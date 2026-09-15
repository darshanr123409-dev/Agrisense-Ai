const express = require('express');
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
router.put('/profile', authMiddleware, (req, res) => {
  try {
    const { name, phone, farmName } = req.body;
    
    const user = Array.from(users.values()).find(u => u.id === req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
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
});

module.exports = router;
