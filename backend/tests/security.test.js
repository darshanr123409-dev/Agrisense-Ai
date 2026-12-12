const jwt = require('jsonwebtoken');
const app = require('../src/server');
const { dispatch } = require('./testHelper');
const { verifyToken } = require('../src/middleware/auth');
const { createRateLimiter } = require('../src/middleware/security');

describe('Security Controls & OWASP Hardening', () => {
  test('sets OWASP security headers and disables X-Powered-By', async () => {
    const res = await dispatch(app, { method: 'GET', url: '/api/health' });

    expect(res.status).toBe(200);
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBe('DENY');
    expect(res.headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(res.headers['content-security-policy']).toContain("default-src 'self'");
  });

  test('rejects disallowed CORS origins with 403', async () => {
    const res = await dispatch(app, {
      method: 'GET',
      url: '/api/health',
      headers: { origin: 'https://evil-attacker.example.com' }
    });

    expect(res.status).toBe(403);
    expect(res.body.error).toMatch(/CORS/i);
  });

  test('allows configured localhost origin via CORS', async () => {
    const res = await dispatch(app, {
      method: 'GET',
      url: '/api/health',
      headers: { origin: 'http://localhost:5173' }
    });

    expect(res.status).toBe(200);
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');
  });

  test('rejects unsigned JWT (alg: none) and tampered tokens', () => {
    const unsignedToken = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url') +
      '.' +
      Buffer.from(JSON.stringify({ userId: 'admin-001', role: 'admin' })).toString('base64url') +
      '.';

    expect(verifyToken(unsignedToken)).toBeNull();

    const wrongSecretToken = jwt.sign({ userId: 'admin-001', role: 'admin' }, 'wrong-secret', {
      algorithm: 'HS256'
    });
    expect(verifyToken(wrongSecretToken)).toBeNull();
  });

  test('rate limiter blocks excessive requests with 429 and Retry-After', () => {
    const limiter = createRateLimiter({ windowMs: 60000, max: 3 });
    const makeReq = () => ({ ip: '10.20.30.40', socket: {} });
    const makeRes = () => {
      const headers = {};
      return {
        statusCode: 200,
        body: null,
        setHeader(k, v) { headers[k.toLowerCase()] = v; },
        getHeader(k) { return headers[k.toLowerCase()]; },
        status(code) { this.statusCode = code; return this; },
        json(data) { this.body = data; return this; }
      };
    };

    let nextCalls = 0;
    for (let i = 0; i < 3; i++) {
      limiter(makeReq(), makeRes(), () => { nextCalls++; });
    }
    expect(nextCalls).toBe(3);

    const blockedRes = makeRes();
    limiter(makeReq(), blockedRes, () => { nextCalls++; });
    expect(nextCalls).toBe(3);
    expect(blockedRes.statusCode).toBe(429);
    expect(blockedRes.getHeader('Retry-After')).toBeDefined();
  });
});
