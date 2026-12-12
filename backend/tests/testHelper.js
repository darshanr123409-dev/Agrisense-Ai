const { EventEmitter } = require('events');
const httpMocks = {
  createRequest({ method = 'GET', url = '/', headers = {}, body = undefined, ip = '127.0.0.1' } = {}) {
    const normalizedHeaders = {};
    for (const [k, v] of Object.entries(headers)) {
      normalizedHeaders[k.toLowerCase()] = v;
    }

    const req = new EventEmitter();
    req.method = method.toUpperCase();
    req.url = url;
    req.originalUrl = url;
    req.headers = normalizedHeaders;
    req.body = body;
    req.ip = ip;
    req.socket = { remoteAddress: ip };
    req.connection = { remoteAddress: ip };
    req.get = (name) => normalizedHeaders[name.toLowerCase()];
    req.header = req.get;

    // Express checks readable stream if body isn't pre-parsed,
    // so if body is provided, simulate raw JSON stream for express.json()
    if (body !== undefined && !normalizedHeaders['content-type']) {
      normalizedHeaders['content-type'] = 'application/json';
    }
    const rawBody = body !== undefined ? Buffer.from(JSON.stringify(body)) : Buffer.alloc(0);
    if (body !== undefined && !normalizedHeaders['content-length']) {
      normalizedHeaders['content-length'] = String(rawBody.length);
    }

    req._rawBody = rawBody;
    req.readable = true;
    req.resume = () => req;
    req.pause = () => req;
    req.destroy = () => {};
    req.on = EventEmitter.prototype.on;
    req.once = EventEmitter.prototype.once;
    req.emit = EventEmitter.prototype.emit;
    req.removeListener = EventEmitter.prototype.removeListener;

    return req;
  },

  createResponse() {
    const res = new EventEmitter();
    res.statusCode = 200;
    res._headers = {};
    res._body = undefined;
    res.headersSent = false;
    res.finished = false;
    res.locals = {};

    res.setHeader = (key, value) => {
      res._headers[key.toLowerCase()] = value;
    };
    res.getHeader = (key) => res._headers[key.toLowerCase()];
    res.removeHeader = (key) => {
      delete res._headers[key.toLowerCase()];
    };
    res.getHeaders = () => ({ ...res._headers });
    res.set = (key, value) => {
      if (typeof key === 'object') {
        for (const [k, v] of Object.entries(key)) res.setHeader(k, v);
      } else {
        res.setHeader(key, value);
      }
      return res;
    };
    res.header = res.set;
    res.type = (val) => {
      res.setHeader('content-type', val);
      return res;
    };
    res.status = (code) => {
      res.statusCode = code;
      return res;
    };
    res.json = (data) => {
      res.setHeader('content-type', 'application/json');
      res._body = data;
      res.headersSent = true;
      res.finished = true;
      res.emit('finish');
      return res;
    };
    res.send = (data) => {
      if (typeof data === 'object' && !Buffer.isBuffer(data)) {
        return res.json(data);
      }
      res._body = data;
      res.headersSent = true;
      res.finished = true;
      res.emit('finish');
      return res;
    };
    res.end = (data) => {
      if (data !== undefined && res._body === undefined) {
        res._body = data;
      }
      res.headersSent = true;
      res.finished = true;
      res.emit('finish');
      return res;
    };

    return res;
  }
};

function dispatch(app, options) {
  return new Promise((resolve, reject) => {
    const req = httpMocks.createRequest(options);
    const res = httpMocks.createResponse();

    res.on('finish', () => {
      resolve({
        status: res.statusCode,
        headers: res._headers,
        body: res._body
      });
    });

    app.handle(req, res, (err) => {
      if (err) return reject(err);
      resolve({
        status: res.statusCode || 404,
        headers: res._headers,
        body: res._body
      });
    });

    // Emit body stream asynchronously so express.json() attaches listeners first
    process.nextTick(() => {
      if (req._rawBody.length > 0) {
        req.emit('data', req._rawBody);
      }
      req.emit('end');
    });
  });
}

module.exports = { dispatch };
