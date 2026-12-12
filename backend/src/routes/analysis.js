const express = require('express');
const { authMiddleware, users, globalScans } = require('../middleware/auth');
const { analyzeImage } = require('../services/aiAnalysis');

const router = express.Router();

const VEGETABLE_CROPS = new Set([
  'tomato', 'potato', 'chili', 'pepper', 'capsicum',
  'onion', 'garlic', 'brinjal', 'eggplant', 'cabbage',
  'cauliflower', 'cucurbit', 'cucumber', 'gourd', 'okra',
  'bhendi', 'beans', 'peas', 'spinach', 'carrot', 'radish'
]);

// Analyze crop image
router.post('/analyze', authMiddleware, async (req, res) => {
  try {
    const { imageData, cropType, fieldName, sampleTag, detectionScope, clientValidation } = req.body;

    if (!imageData || typeof imageData !== 'string') {
      return res.status(400).json({ error: 'Valid image data is required' });
    }

    if (imageData.length > 15 * 1024 * 1024) {
      return res.status(413).json({ error: 'Image payload exceeds maximum 15MB limit' });
    }

    const normalizedCrop = String(cropType || 'tomato').toLowerCase().trim().slice(0, 40);
    const safeFieldName = String(fieldName || 'Monitored Plot').trim().slice(0, 100);
    const isVegetable = VEGETABLE_CROPS.has(normalizedCrop);

    // If optical canvas validator flagged as non-crop, reject immediately
    if (clientValidation && clientValidation.isValid === false) {
      return res.json({
        success: true,
        analysis: {
          isValidCrop: false,
          errorType: clientValidation.errorType || 'NON_CROP_IMAGE',
          detectedCategory: clientValidation.detectedType || 'Inanimate Object / Non-Plant Material',
          confidence: clientValidation.confidence || 97,
          message: clientValidation.message || 'Non-crop material detected. Only authentic vegetable and fruit crop photos are valid for diagnosis.',
          cropType: normalizedCrop,
          isVegetable,
          fieldName: safeFieldName || 'Uploaded Specimen',
          analyzedAt: new Date()
        },
        analysisId: 'scan-rejected-' + Date.now()
      });
    }

    // Analyze image using AI service with single, dual or triple disease detection scope
    const analysis = await analyzeImage(imageData, normalizedCrop, sampleTag || '', detectionScope || 'auto', clientValidation);

    if (!analysis.success) {
      return res.status(500).json({ error: analysis.error });
    }

    // Handle invalid non-crop specimen rejection gracefully
    if (!analysis.isValidCrop) {
      return res.json({
        success: true,
        analysis: {
          isValidCrop: false,
          errorType: analysis.errorType || 'NON_CROP_IMAGE',
          detectedCategory: analysis.detectedCategory || 'Inanimate Object / Unknown Material',
          confidence: analysis.confidence || 95,
          message: analysis.message || 'Non-crop material detected. Only authentic vegetable and fruit crop photos are valid for diagnosis.',
          metrics: analysis.metrics || null,
          cropType: normalizedCrop,
          isVegetable,
          fieldName: safeFieldName || 'Uploaded Specimen',
          analyzedAt: new Date()
        },
        analysisId: 'scan-rejected-' + Date.now()
      });
    }

    const scanId = 'scan-' + Date.now();
    const user = Array.from(users.values()).find(u => u.id === req.userId);
    const farmerName = user ? user.name : 'Independent Farmer';

    const scanRecord = {
      id: scanId,
      ...analysis,
      cropType: normalizedCrop,
      isVegetable,
      fieldName: safeFieldName,
      farmer: farmerName,
      userId: req.userId || 'guest',
      analyzedAt: new Date()
    };

    // Store analysis in user history
    if (user) {
      if (!user.analysisHistory) user.analysisHistory = [];
      user.analysisHistory.push(scanRecord);
    }

    // Store in global platform scan records for Admin analytics
    globalScans.unshift(scanRecord);

    res.json({
      success: true,
      analysis,
      analysisId: scanId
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
