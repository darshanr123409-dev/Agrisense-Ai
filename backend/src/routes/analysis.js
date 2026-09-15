const express = require('express');
const { authMiddleware, users } = require('../middleware/auth');
const { analyzeImage } = require('../services/aiAnalysis');

const router = express.Router();

// Analyze crop image
router.post('/analyze', authMiddleware, async (req, res) => {
  try {
    const { imageData, cropType, fieldName } = req.body;

    if (!imageData) {
      return res.status(400).json({ error: 'Image data is required' });
    }

    // Analyze image using AI service
    const analysis = await analyzeImage(imageData, cropType || 'general');

    if (!analysis.success) {
      return res.status(500).json({ error: analysis.error });
    }

    // Store analysis in user history
    const user = Array.from(users.values()).find(u => u.id === req.userId);
    if (user) {
      user.analysisHistory.push({
        id: Date.now().toString(),
        ...analysis,
        fieldName: fieldName || 'Unknown Field',
        analyzedAt: new Date()
      });
    }

    res.json({
      success: true,
      analysis,
      analysisId: Date.now().toString()
    });
  } catch (error) {
    console.error('Analysis route error:', error);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

// Get analysis history
router.get('/history', authMiddleware, (req, res) => {
  try {
    const user = Array.from(users.values()).find(u => u.id === req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      history: user.analysisHistory || [],
      totalAnalyses: (user.analysisHistory || []).length
    });
  } catch (error) {
    console.error('History retrieval error:', error);
    res.status(500).json({ error: 'Failed to retrieve history' });
  }
});

// Get single analysis
router.get('/analysis/:id', authMiddleware, (req, res) => {
  try {
    const user = Array.from(users.values()).find(u => u.id === req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const analysis = user.analysisHistory?.find(a => a.id === req.params.id);
    
    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    res.json(analysis);
  } catch (error) {
    console.error('Analysis retrieval error:', error);
    res.status(500).json({ error: 'Failed to retrieve analysis' });
  }
});

// Get health status and stats
router.get('/stats', authMiddleware, (req, res) => {
  try {
    const user = Array.from(users.values()).find(u => u.id === req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const history = user.analysisHistory || [];
    const healthyCount = history.filter(a => a.disease === 'Healthy').length;
    const diseaseCount = history.length - healthyCount;

    res.json({
      totalAnalyses: history.length,
      healthyPlants: healthyCount,
      diseasedPlants: diseaseCount,
      recentAnalyses: history.slice(-5).reverse()
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to retrieve stats' });
  }
});

module.exports = router;
