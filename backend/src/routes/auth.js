const express = require('express');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { body, validationResult } = require('express-validator');
const {
  generateToken,
  authMiddleware,
  seedDatabase,
  users,
  loginHistory
} = require('../middleware/auth');
const { authRateLimiter } = require('../middleware/security');

const router = express.Router();

// Store for password reset tokens (in production, use database)
const resetTokens = new Map();

const handleValidationErrors = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  return null;
};

// Sign Up
router.post(
  '/signup',
  authRateLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6, max: 128 }).withMessage('Password must be at least 6 characters'),
    body('phone').optional({ checkFalsy: true }).trim().isLength({ max: 25 }).withMessage('Invalid phone length'),
    body('farmName').optional({ checkFalsy: true }).trim().isLength({ max: 120 }).withMessage('Farm name too long')
  ],
  async (req, res) => {
    try {
      await seedDatabase();
      const validationError = handleValidationErrors(req, res);
      if (validationError) return;

      const { name, email, password, phone, farmName } = req.body;
      const normalizedEmail = email.toLowerCase().trim();

      // Check if user exists
      if (users.has(normalizedEmail)) {
        return res.status(409).json({ error: 'User already exists' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const userId = 'usr-' + Date.now();
      const newUser = {
        id: userId,
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        phone: (phone || '').trim(),
        farmName: (farmName || 'Independent Farmer Plot').trim(),
        role: 'farmer',
        createdAt: new Date(),
        lastLoginAt: new Date(),
        loginCount: 1,
        isOnline: true,
        analysisHistory: []
      };

      users.set(normalizedEmail, newUser);

      // Record login history
      loginHistory.unshift({
        userId,
        name: newUser.name,
        email: normalizedEmail,
        farmName: newUser.farmName,
        role: 'farmer',
        loginTime: new Date(),
        ip: req.ip || '127.0.0.1',
        userAgent: String(req.headers['user-agent'] || 'Browser').slice(0, 200)
      });

      const token = generateToken(userId, 'farmer');

      res.status(201).json({
        message: 'User registered successfully',
        token,
        user: {
          id: userId,
          name: newUser.name,
          email: normalizedEmail,
          farmName: newUser.farmName,
          phone: newUser.phone,
          role: 'farmer'
        }
      });
    } catch (error) {
      console.error('Signup error:', error);
      res.status(500).json({ error: 'Signup failed' });
    }
  }
);

// Login
router.post(
  '/login',
  authRateLimiter,
  [
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  async (req, res) => {
    try {
      await seedDatabase();
      const validationError = handleValidationErrors(req, res);
      if (validationError) return;

      const { email, password } = req.body;
      const normalizedEmail = email.toLowerCase().trim();
      const user = users.get(normalizedEmail);

      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      // Update login status
      user.lastLoginAt = new Date();
      user.loginCount = (user.loginCount || 0) + 1;
      user.isOnline = true;

      // Record in global login history
      loginHistory.unshift({
        userId: user.id,
        name: user.name,
        email: user.email,
        farmName: user.farmName || '',
        role: user.role || 'farmer',
        loginTime: new Date(),
        ip: req.ip || '127.0.0.1',
        userAgent: String(req.headers['user-agent'] || 'Browser').slice(0, 200)
      });

      const token = generateToken(user.id, user.role || 'farmer');

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          farmName: user.farmName,
          phone: user.phone,
          role: user.role || 'farmer'
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  }
);

// Verify Token
router.get('/verify', authMiddleware, (req, res) => {
  const user = Array.from(users.values()).find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({
    valid: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      farmName: user.farmName,
      phone: user.phone,
      role: user.role || 'farmer'
    }
  });
});

// Forgot Password
router.post(
  '/forgot-password',
  authRateLimiter,
  [body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required')],
  async (req, res) => {
    try {
      await seedDatabase();
      const validationError = handleValidationErrors(req, res);
      if (validationError) return;

      const { email } = req.body;
      const normalizedEmail = email.toLowerCase().trim();
      const user = users.get(normalizedEmail);
      if (!user) {
        return res.json({ message: 'If this email exists, a reset link has been sent' });
      }

      const resetToken = crypto.randomBytes(32).toString('hex');
      resetTokens.set(resetToken, {
        email: normalizedEmail,
        expiresAt: Date.now() + 15 * 60 * 1000
      });

      res.json({ message: 'If this email exists, a reset link has been sent' });
    } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json({ error: 'Failed to process request' });
    }
  }
);

// Reset Password
router.post(
  '/reset-password',
  authRateLimiter,
  [
    body('token').trim().isLength({ min: 16 }).withMessage('Valid reset token is required'),
    body('newPassword').isLength({ min: 6, max: 128 }).withMessage('New password must be at least 6 characters')
  ],
  async (req, res) => {
    try {
      const validationError = handleValidationErrors(req, res);
      if (validationError) return;

      const { token, newPassword } = req.body;
      const resetData = resetTokens.get(token);
      if (!resetData) {
        return res.status(400).json({ error: 'Invalid or expired reset token' });
      }

      if (resetData.expiresAt < Date.now()) {
        resetTokens.delete(token);
        return res.status(400).json({ error: 'Reset token has expired' });
      }

      const user = users.get(resetData.email);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedPassword;
      resetTokens.delete(token);

      res.json({ message: 'Password reset successfully' });
    } catch (error) {
      console.error('Reset password error:', error);
      res.status(500).json({ error: 'Failed to reset password' });
    }
  }
);

module.exports = router;
