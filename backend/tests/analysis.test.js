const app = require('../src/server');
const { dispatch } = require('./testHelper');

describe('Crop Analysis & Botanical Specimen Validation', () => {
  let farmerToken = '';

  beforeAll(async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/auth/login',
      body: { email: 'ramesh@kisan.in', password: process.env.DEMO_FARMER_PASSWORD || 'farmer123' }
    });
    farmerToken = res.body.token;
  });

  test('requires authentication for /api/analysis/analyze', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/analysis/analyze',
      body: { imageData: 'data:image/jpeg;base64,xxxx', cropType: 'tomato' }
    });
    expect(res.status).toBe(401);
  });

  test('rejects non-crop specimen flagged by clientValidation without assigning a disease', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/analysis/analyze',
      headers: { Authorization: `Bearer ${farmerToken}` },
      body: {
        imageData: 'data:image/jpeg;base64,xxxx',
        cropType: 'tomato',
        clientValidation: {
          isValid: false,
          errorType: 'SCREENSHOT_DOCUMENT',
          detectedType: 'Webpage Screenshot / Text Document',
          confidence: 97,
          message: 'Digital screenshot detected.'
        }
      }
    });

    expect(res.status).toBe(200);
    expect(res.body.analysis.isValidCrop).toBe(false);
    expect(res.body.analysis.disease).toBeUndefined();
    expect(res.body.analysis.errorType).toBe('SCREENSHOT_DOCUMENT');
  });

  test('cannot bypass server-side botanical check with spoofed clientValidation.isValid=true', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/analysis/analyze',
      headers: { Authorization: `Bearer ${farmerToken}` },
      body: {
        imageData: 'data:image/jpeg;name=person_selfie.jpg;base64,xxxx',
        cropType: 'tomato',
        clientValidation: { isValid: true }
      }
    });

    expect(res.status).toBe(200);
    expect(res.body.analysis.isValidCrop).toBe(false);
    expect(res.body.analysis.disease).toBeUndefined();
  });

  test('analyzes genuine vegetable crop specimen and updates farmer history & stats', async () => {
    const res = await dispatch(app, {
      method: 'POST',
      url: '/api/analysis/analyze',
      headers: { Authorization: `Bearer ${farmerToken}` },
      body: {
        imageData: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=',
        cropType: 'tomato',
        fieldName: 'Greenhouse North',
        sampleTag: 'Tomato Triple Disease',
        detectionScope: 'triple'
      }
    });

    expect(res.status).toBe(200);
    expect(res.body.analysis.isValidCrop).toBe(true);
    expect(res.body.analysis.disease).toBe('Tomato Triple Disease');
    expect(res.body.analysis.diseases).toHaveLength(3);

    const statsRes = await dispatch(app, {
      method: 'GET',
      url: '/api/analysis/stats',
      headers: { Authorization: `Bearer ${farmerToken}` }
    });
    expect(statsRes.status).toBe(200);
    expect(statsRes.body.totalAnalyses).toBeGreaterThanOrEqual(1);
  });
});
