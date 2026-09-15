const express = require('express');
const bcrypt = require('bcryptjs');
const { generateToken, verifyToken, authMiddleware, users } = require('../middleware/auth');

const router = express.Router();

// Store for password reset tokens (in production, use database)
const resetTokens = new Map();

// Sign Up
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, phone, farmName } = req.body;

    // Validation
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Check if user exists
    if (users.has(email)) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const userId = Date.now().toString();
    users.set(email, {
      id: userId,
      name,
      email,
      password: hashedPassword,
      phone,
      farmName,
      createdAt: new Date(),
      analysisHistory: []
    });

    const token = generateToken(userId);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: userId,
        name,
        email,
        farmName
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Signup failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = users.get(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken(user.id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        farmName: user.farmName,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Verify Token
router.get('/verify', authMiddleware, (req, res) => {
  res.json({ valid: true, userId: req.userId });
});

// Forgot Password
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const user = users.get(email);
    if (!user) {
      // Don't reveal if email exists or not (security best practice)
      return res.json({ message: 'If this email exists, a reset link has been sent' });
    }

    // Generate reset token (in production, use crypto and store in database)
    const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    // Store token with expiration (15 minutes)
    resetTokens.set(resetToken, {
      email,
      expiresAt: Date.now() + 15 * 60 * 1000
    });

    // In production, send email with reset link
    // For now, just log it
    console.log(`Password reset token for ${email}: ${resetToken}`);

    res.json({ message: 'If this email exists, a reset link has been sent' });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

// Reset Password
router.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ error: 'Token and new password are required' });
    }

    const resetData = resetTokens.get(token);
    if (!resetData) {
      return res.status(400).json({ error: 'Invalid or expired reset token' });
    }

    // Check if token expired
    if (resetData.expiresAt < Date.now()) {
      resetTokens.delete(token);
      return res.status(400).json({ error: 'Reset token has expired' });
    }

    const user = users.get(resetData.email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    // Delete used token
    resetTokens.delete(token);

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ error: 'Failed to reset password' });
  }
});

module.exports = router;
