const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const { securityHeaders, apiRateLimiter } = require('./middleware/security');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Security headers & global API rate limiting
app.use(securityHeaders);
app.use('/api', apiRateLimiter);

// Strict CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      process.env.FRONTEND_URL
    ].filter(Boolean);

    const isAllowedRenderOrigin =
      process.env.NODE_ENV === 'production' &&
      typeof origin === 'string' &&
      /^https:\/\/[a-z0-9-]+\.onrender\.com$/i.test(origin);

    if (!origin || allowedOrigins.includes(origin) || isAllowedRenderOrigin) {
      callback(null, true);
    } else {
      const err = new Error('Not allowed by CORS');
      err.status = 403;
      callback(err);
    }
  },
  credentials: true
}));

// Scope larger JSON body limit exclusively to image analysis route
app.use('/api/analysis', express.json({ limit: '15mb' }));
app.use(express.json({ limit: '256kb' }));
app.use(express.urlencoded({ limit: '256kb', extended: true }));

// Import routes
const authRoutes = require('./routes/auth');
const analysisRoutes = require('./routes/analysis');
const userRoutes = require('./routes/user');
const adminRoutes = require('./routes/admin');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/analysis', analysisRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'AgriSense AI Backend is running', timestamp: new Date() });
});

// Serve frontend static build if available (Unified full-stack deployment on Render)
const frontendDistPath = path.resolve(__dirname, '../../frontend/dist');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  if (process.env.NODE_ENV !== 'test') {
    console.error(err.stack);
  }
  const status = err.status || 500;
  const message =
    process.env.NODE_ENV === 'production' && status >= 500
      ? 'Internal Server Error'
      : err.message || 'Internal Server Error';

  res.status(status).json({
    error: message,
    status
  });
});

// 404 handler fallback
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server if directly executed
const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🌱 AgriSense AI Backend running on port ${PORT}`);
    console.log(`🛡️ AgriSense Admin API active on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

module.exports = app;
