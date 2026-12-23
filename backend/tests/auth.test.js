const app = require('../src/server');
const { dispatch } = require('./testHelper');

describe('Authentication & User Profile Routes', () => {
  const uniqueEmail = `farmer_${Date.now()}@testfarm.in`;
  let farmerToken = '';

  test('rejects signup with invalid email or short password', async () => {
    const badEmailRes = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/signup',
      body: { name: 'Test Farmer', email: 'not-an-email', password: 'password123' }
    });
    expect(badEmailRes.status).toBe(400);

    const shortPwRes = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/signup',
      body: { name: 'Test Farmer', email: uniqueEmail, password: '123' }
    });
    expect(shortPwRes.status).toBe(400);
  });

  test('registers a new farmer and returns valid JWT', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/signup',
      body: {
        name: 'Kiran Gowda',
        email: uniqueEmail,
        password: 'securePassword123',
        phone: '+91 99001 11223',
        farmName: 'Kiran Tomato Plot'
      }
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user.email).toBe(uniqueEmail.toLowerCase());
    expect(res.body.user.role).toBe('farmer');
    farmerToken = res.body.token;
  });

  test('rejects duplicate signup with 409', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/signup',
      body: {
        name: 'Kiran Gowda',
        email: uniqueEmail,
        password: 'securePassword123'
      }
    });

    expect(res.status).toBe(409);
  });

  test('rejects login with wrong password and accepts valid password', async () => {
    const failRes = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/login',
      body: { email: uniqueEmail, password: 'wrongPassword' }
    });
    expect(failRes.status).toBe(401);
    expect(failRes.body.error).toBe('Invalid email or password');
    expect(failRes.body.token).toBeUndefined();

    const okRes = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/login',
      body: { email: uniqueEmail, password: 'securePassword123' }
    });
    expect(okRes.status).toBe(200);
    expect(okRes.body.token).toBeTruthy();

    const verifyRes = await dispatch(app, {
      method: 'GET',
      url: '/api/auth/verify',
      headers: { Authorization: `Bearer ${okRes.body.token}` }
    });
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.valid).toBe(true);
  });

  test('verifies token and updates user profile without leaking password hash', async () => {
    const verifyRes = await dispatch(app, {
      method: 'GET',
      url: '/api/auth/verify',
      headers: { Authorization: `Bearer ${farmerToken}` }
    });
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.valid).toBe(true);

    const profileRes = await dispatch(app, {
      method: 'GET',
      url: '/api/user/profile',
      headers: { Authorization: `Bearer ${farmerToken}` }
    });
    expect(profileRes.status).toBe(200);
    expect(profileRes.body.password).toBeUndefined();

    const updateRes = await dispatch(app, {
      method: 'PUT',
      url: '/api/user/profile',
      headers: { Authorization: `Bearer ${farmerToken}` },
      body: { name: 'Kiran Gowda Updated', farmName: 'Updated Greenhouse' }
    });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.user.name).toBe('Kiran Gowda Updated');
    expect(updateRes.body.user.password).toBeUndefined();
  });
});
