const express = require('express');
const { body, validationResult } = require('express-validator');
const { authMiddleware, users } = require('../middleware/auth');

const router = express.Router();

// Get user profile
router.get('/profile', authMiddleware, (req, res) => {
  try {
    const user = Array.from(users.values()).find(u => u.id === req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { password, ...userWithoutPassword } = user;
    userWithoutPassword.analysisCount = user.analysisHistory?.length || 0;

    res.json(userWithoutPassword);
  } catch (error) {
    console.error('Profile retrieval error:', error);
    res.status(500).json({ error: 'Failed to retrieve profile' });
  }
});

// Update user profile
router.put(
  '/profile',
  authMiddleware,
  [
    body('name').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2 to 100 characters'),
    body('phone').optional().trim().isLength({ max: 25 }).withMessage('Phone number too long'),
    body('farmName').optional().trim().isLength({ max: 120 }).withMessage('Farm name too long')
  ],
  (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { name, phone, farmName } = req.body;
      const user = Array.from(users.values()).find(u => u.id === req.userId);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (name) user.name = name;
      if (phone !== undefined) user.phone = phone;
      if (farmName) user.farmName = farmName;

      const { password, ...userWithoutPassword } = user;

      res.json({
        message: 'Profile updated successfully',
        user: userWithoutPassword
      });
    } catch (error) {
      console.error('Profile update error:', error);
      res.status(500).json({ error: 'Failed to update profile' });
    }
  }
);

module.exports = router;
