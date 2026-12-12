const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

// Ephemeral fallback secret if JWT_SECRET env var is omitted in local dev/test
const RUNTIME_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');
const getJwtSecret = () => {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 16) {
    return process.env.JWT_SECRET;
  }
  if (process.env.NODE_ENV === 'production') {
    console.warn('[SECURITY WARNING] JWT_SECRET is not set or too short in production; using ephemeral runtime secret.');
  }
  return RUNTIME_FALLBACK_SECRET;
};

// Mock user database (in production, use MongoDB)
const users = new Map();

// Global audit & analytics stores
const visitorStats = {
  totalVisits: 14820,
  uniqueVisitors: new Set([
    '192.168.1.101', '192.168.1.102', '192.168.1.103', '10.0.0.5',
    '10.0.0.12', '172.16.0.4', '172.16.0.8', '192.168.0.21'
  ]),
  guestVisits: 6240,
  pageViews: 38920,
  recentVisits: []
};

// Logged-in session history
const loginHistory = [];

// Global scan records across all users & visitors
const globalScans = [];

// Seed sample users with pre-hashed passwords
const seedDatabase = async () => {
  if (users.size > 0) return;

  const defaultPassword = await bcrypt.hash(process.env.DEMO_FARMER_PASSWORD || 'farmer123', 10);
  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);

  // Admin user
  users.set('admin@agrisense.ai', {
    id: 'admin-001',
    name: 'AgriSense Super Admin',
    email: 'admin@agrisense.ai',
    password: adminPassword,
    role: 'admin',
    phone: '+91 80000 99999',
    farmName: 'AgriSense AI Command Center',
    createdAt: new Date('2026-01-15T08:00:00Z'),
    lastLoginAt: new Date(),
    loginCount: 142,
    isOnline: true,
    analysisHistory: []
  });

  // Sample Registered Farmers across India
  const initialFarmers = [
    {
      id: 'usr-101',
      name: 'Ramesh Patel',
      email: 'ramesh@kisan.in',
      farmName: 'Green Valley Farms, Mandya',
      phone: '+91 98451 22334',
      createdAt: new Date('2026-03-10T10:15:00Z'),
      lastLoginAt: new Date(Date.now() - 1000 * 60 * 18), // 18 mins ago (Online)
      loginCount: 28,
      isOnline: true,
      analysisHistory: []
    },
    {
      id: 'usr-102',
      name: 'Suresh Kumar',
      email: 'suresh@krishi.org',
      farmName: 'Suresh Polyhouse Vegetables, Kolar',
      phone: '+91 94480 88912',
      createdAt: new Date('2026-04-02T14:20:00Z'),
      lastLoginAt: new Date(Date.now() - 1000 * 60 * 45), // 45 mins ago
      loginCount: 34,
      isOnline: true,
      analysisHistory: []
    },
    {
      id: 'usr-103',
      name: 'Ananya Sharma',
      email: 'ananya@agrifarm.in',
      farmName: 'Shree Nilaya Farm, Belagavi',
      phone: '+91 97312 45678',
      createdAt: new Date('2026-05-18T09:30:00Z'),
      lastLoginAt: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
      loginCount: 19,
      isOnline: false,
      analysisHistory: []
    },
    {
      id: 'usr-104',
      name: 'Priya Reddy',
      email: 'priya@vegfarms.com',
      farmName: 'Reddy Vegetable Clusters, Chittoor',
      phone: '+91 91234 56780',
      createdAt: new Date('2026-06-22T11:45:00Z'),
      lastLoginAt: new Date(Date.now() - 1000 * 60 * 240), // 4 hours ago
      loginCount: 42,
      isOnline: false,
      analysisHistory: []
    },
    {
      id: 'usr-105',
      name: 'Manoj Gowda',
      email: 'manoj@kisanmart.in',
      farmName: 'Cauvery Agro Nursery, Mysuru',
      phone: '+91 98800 11223',
      createdAt: new Date('2026-07-08T16:10:00Z'),
      lastLoginAt: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago (Online)
      loginCount: 51,
      isOnline: true,
      analysisHistory: []
    },
    {
      id: 'usr-106',
      name: 'Balwinder Singh',
      email: 'balwinder@punjabfarm.com',
      farmName: 'Golden Fields, Jalandhar',
      phone: '+91 98140 55443',
      createdAt: new Date('2026-08-14T07:50:00Z'),
      lastLoginAt: new Date(Date.now() - 1000 * 60 * 600),
      loginCount: 16,
      isOnline: false,
      analysisHistory: []
    }
  ];

  for (const f of initialFarmers) {
    users.set(f.email, {
      ...f,
      password: defaultPassword,
      role: 'farmer'
    });

    // Record a login history event
    loginHistory.push({
      userId: f.id,
      name: f.name,
      email: f.email,
      farmName: f.farmName,
      role: 'farmer',
      loginTime: f.lastLoginAt,
      ip: `192.168.1.${Math.floor(Math.random() * 200) + 10}`,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Mobile)'
    });
  }

  // Seed representative Vegetable crop scans & field diagnostic records
  const sampleVegetableDiseases = [
    {
      cropType: 'tomato',
      isVegetable: true,
      disease: 'Tomato Triple Disease',
      primaryDiagnosis: 'Tomato Triple Disease Complex (Early Blight + Late Blight + Septoria Leaf Spot)',
      severity: 'high',
      confidence: 96,
      recommendedRemedy: 'Indofil M-45 (Mancozeb) + Ridomil Gold (Metalaxyl) + Blitox 50',
      treatmentType: 'Integrated Chemical & Bio-Schedule',
      farmer: 'Ramesh Patel',
      fieldName: 'Tomato North Acre Plot A'
    },
    {
      cropType: 'tomato',
      isVegetable: true,
      disease: 'Early Blight',
      primaryDiagnosis: 'Tomato Early Blight (Alternaria solani)',
      severity: 'high',
      confidence: 94,
      recommendedRemedy: 'Mancozeb 75% WP @ 2.5g/L + Neem Oil 10,000 PPM',
      treatmentType: 'Chemical Spray + Pruning',
      farmer: 'Suresh Kumar',
      fieldName: 'Polyhouse Block 2'
    },
    {
      cropType: 'chili',
      isVegetable: true,
      disease: 'Chili Anthracnose',
      primaryDiagnosis: 'Chili Anthracnose Dieback & Fruit Rot (Colletotrichum capsici)',
      severity: 'high',
      confidence: 93,
      recommendedRemedy: 'Amistar Top (Azoxystrobin + Difenoconazole) @ 1ml/L',
      treatmentType: 'Systemic Fungicide Curative',
      farmer: 'Priya Reddy',
      fieldName: 'Chili Rows B4-B10'
    },
    {
      cropType: 'chili',
      isVegetable: true,
      disease: 'Chili Triple Disease',
      primaryDiagnosis: 'Chili Triple Complex (Anthracnose + Mildew + Bacterial Spot)',
      severity: 'high',
      confidence: 95,
      recommendedRemedy: 'Streptocycline 0.5g/L + Copper Oxychloride 2g/L + Amistar Top',
      treatmentType: 'Bactericide & Fungicide Protocol',
      farmer: 'Manoj Gowda',
      fieldName: 'Cauvery Green Plot'
    },
    {
      cropType: 'potato',
      isVegetable: true,
      disease: 'Late Blight',
      primaryDiagnosis: 'Potato Late Blight (Phytophthora infestans)',
      severity: 'high',
      confidence: 96,
      recommendedRemedy: 'Curzate (Cymoxanil + Mancozeb) @ 2g/L or Ridomil Gold',
      treatmentType: 'Emergency Oomycete Knockdown',
      farmer: 'Balwinder Singh',
      fieldName: 'Potato Central Field'
    },
    {
      cropType: 'potato',
      isVegetable: true,
      disease: 'Potato Triple Disease',
      primaryDiagnosis: 'Potato Triple Complex (Late Blight + Early Blight + Black Scurf)',
      severity: 'high',
      confidence: 96,
      recommendedRemedy: 'Metalaxyl-M + Mancozeb 64% WP + Copper Oxychloride',
      treatmentType: 'Dual-Tank Foliar Prescription',
      farmer: 'Ramesh Patel',
      fieldName: 'Tuber Field 3'
    },
    {
      cropType: 'onion',
      isVegetable: true,
      disease: 'Onion Purple Blotch',
      primaryDiagnosis: 'Onion Purple Blotch (Alternaria porri)',
      severity: 'medium',
      confidence: 92,
      recommendedRemedy: 'Tebuconazole 25.9% EC @ 1.5ml/L + Sandovit Sticker',
      treatmentType: 'Systemic Triazole + Wetting Agent',
      farmer: 'Ananya Sharma',
      fieldName: 'Belagavi Red Onion Plot'
    },
    {
      cropType: 'brinjal',
      isVegetable: true,
      disease: 'Tomato Triple Disease',
      primaryDiagnosis: 'Solanaceae Foliar Blight & Leaf Spot Complex',
      severity: 'high',
      confidence: 91,
      recommendedRemedy: 'Copper Oxychloride 50% WP @ 2.5g/L + Mancozeb',
      treatmentType: 'Protective Foliar Barrier',
      farmer: 'Suresh Kumar',
      fieldName: 'Eggplant Polyhouse East'
    },
    {
      cropType: 'cabbage',
      isVegetable: true,
      disease: 'Leaf Spot',
      primaryDiagnosis: 'Brassica Alternaria Leaf Spot & Black Rot',
      severity: 'medium',
      confidence: 89,
      recommendedRemedy: 'Chlorothalonil 75% WP @ 2g/L + Neem Bio-Extract',
      treatmentType: 'Preventative Contact Fungicide',
      farmer: 'Priya Reddy',
      fieldName: 'Cabbage Raised Bed C'
    },
    {
      cropType: 'cucurbit',
      isVegetable: true,
      disease: 'Powdery Mildew',
      primaryDiagnosis: 'Cucurbit Powdery Mildew (Erysiphe cichoracearum)',
      severity: 'medium',
      confidence: 93,
      recommendedRemedy: 'Sulfex (Wettable Sulphur 80% WDG) @ 3g/L',
      treatmentType: 'Foliar Sulphur Dusting / Spray',
      farmer: 'Manoj Gowda',
      fieldName: 'Cucumber Trellis #1'
    },
    {
      cropType: 'okra',
      isVegetable: true,
      disease: 'Chili Triple Disease',
      primaryDiagnosis: 'Bhendi Cercospora Leaf Spot & Blight Complex',
      severity: 'medium',
      confidence: 90,
      recommendedRemedy: 'Mancozeb 75% WP @ 2.5g/L + Pseudomonas fluorescens',
      treatmentType: 'Combined Bio-Chemical Regimen',
      farmer: 'Ramesh Patel',
      fieldName: 'Okra Patch South'
    },
    {
      cropType: 'tomato',
      isVegetable: true,
      disease: 'Tomato Multi-Disease',
      primaryDiagnosis: 'Tomato Dual Co-Infection (Early Blight + Septoria Spot)',
      severity: 'high',
      confidence: 93,
      recommendedRemedy: 'Azoxystrobin + Difenoconazole SC @ 1ml/L',
      treatmentType: 'Dual Broad Spectrum Foliar',
      farmer: 'Guest Farmer',
      fieldName: 'Kolar Open Field'
    },
    {
      cropType: 'mango',
      isVegetable: false,
      disease: 'Mango Multi-Disease',
      primaryDiagnosis: 'Mango Blossom & Foliar Complex (Anthracnose + Powdery Mildew)',
      severity: 'high',
      confidence: 93,
      recommendedRemedy: 'Azoxystrobin + Difenoconazole @ 1ml/L',
      treatmentType: 'Orchard Panicle Spray',
      farmer: 'Manoj Gowda',
      fieldName: 'Alphonso Orchard Block 1'
    },
    {
      cropType: 'citrus',
      isVegetable: false,
      disease: 'Citrus Canker',
      primaryDiagnosis: 'Citrus Bacterial Canker (Lemon / Orange)',
      severity: 'high',
      confidence: 94,
      recommendedRemedy: 'Streptocycline 1g/10L + Copper Oxychloride 30g/10L',
      treatmentType: 'Bactericide Tank Mix',
      farmer: 'Ananya Sharma',
      fieldName: 'Lemon Grove East'
    }
  ];

  sampleVegetableDiseases.forEach((scan, index) => {
    globalScans.push({
      id: `scan-${1000 + index}`,
      ...scan,
      analyzedAt: new Date(Date.now() - (index * 3600 * 1000 * 4) - 1000 * 60 * 15)
    });
  });
};

// Immediately execute seed
seedDatabase().catch(err => console.error('Seed error:', err));

const generateToken = (userId, role = 'farmer') => {
  return jwt.sign(
    { userId, role },
    getJwtSecret(),
    { expiresIn: '7d', algorithm: 'HS256' }
  );
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] });
  } catch (error) {
    return null;
  }
};

const extractBearerToken = (authHeader) => {
  if (!authHeader || typeof authHeader !== 'string') return null;
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer' || !parts[1].trim()) {
    return null;
  }
  return parts[1].trim();
};

const authMiddleware = (req, res, next) => {
  const token = extractBearerToken(req.headers.authorization);
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  req.userId = decoded.userId;
  req.userRole = decoded.role || 'farmer';
  next();
};

const adminMiddleware = (req, res, next) => {
  const token = extractBearerToken(req.headers.authorization);
  
  if (!token) {
    return res.status(401).json({ error: 'Admin authorization token required' });
  }

  const decoded = verifyToken(token);
  if (!decoded || decoded.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied: Admin privileges required' });
  }

  req.userId = decoded.userId;
  req.userRole = 'admin';
  next();
};

module.exports = {
  generateToken,
  verifyToken,
  authMiddleware,
  adminMiddleware,
  seedDatabase,
  users,
  loginHistory,
  visitorStats,
  globalScans
};
