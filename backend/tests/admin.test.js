const app = require('../src/server');
const { dispatch } = require('./testHelper');

describe('Admin Portal RBAC & Analytics Routes', () => {
  let adminToken = '';
  let farmerToken = '';

  beforeAll(async () => {
    const farmerRes = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/login',
      body: { email: 'ramesh@kisan.in', password: process.env.DEMO_FARMER_PASSWORD || 'farmer123' }
    });
    farmerToken = farmerRes.body.token;
  });

  test('rejects farmer credentials on admin login', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/admin/login',
      body: { email: 'ramesh@kisan.in', password: process.env.DEMO_FARMER_PASSWORD || 'farmer123' }
    });
    expect(res.status).toBe(401);
  });

  test('authenticates seeded admin via bcrypt and issues admin token', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/admin/login',
      body: { email: 'admin@agrisense.ai', password: process.env.ADMIN_PASSWORD || 'admin123' }
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeTruthy();
    expect(res.body.admin.role).toBe('admin');
    adminToken = res.body.token;
  });

  test('blocks unauthenticated and farmer access to /api/admin/stats', async () => {
    const noAuthRes = await dispatch(app, { method: 'GET', url: '/api/admin/stats' });
    expect(noAuthRes.status).toBe(401);

    const farmerAuthRes = await dispatch(app, {
      method: 'GET',
      url: '/api/admin/stats',
      headers: { Authorization: `Bearer ${farmerToken}` }
    });
    expect(farmerAuthRes.status).toBe(403);
  });

  test('returns vegetable disease intelligence and user stats to authorized admin', async () => {
    const statsRes = await dispatch(app, {
      method: 'GET',
      url: '/api/admin/stats',
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    expect(statsRes.status).toBe(200);
    expect(statsRes.body.overview.totalWebsiteVisits).toBeGreaterThan(0);
    expect(statsRes.body.vegetableIntelligence.topVegetableDiseases.length).toBeGreaterThan(0);

    const usersRes = await dispatch(app, {
      method: 'GET',
      url: '/api/admin/users',
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    expect(usersRes.status).toBe(200);
    expect(usersRes.body.users.length).toBeGreaterThanOrEqual(6);
  });

  test('tracks website visit and simulates live scan', async () => {
    const visitRes = await dispatch(app, {
      method: 'POST',
      url: '/api/admin/track-visit',
      body: { path: '/dashboard', isGuest: true }
    });
    expect(visitRes.status).toBe(200);
    expect(visitRes.body.success).toBe(true);

    const simRes = await dispatch(app, {
      method: 'POST',
      url: '/api/admin/simulate-scan',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: { cropType: 'tomato', disease: 'Tomato Early Blight', farmerName: 'Test Sensor' }
    });
    expect(simRes.status).toBe(200);
    expect(simRes.body.scan.isVegetable).toBe(true);
  });
});
