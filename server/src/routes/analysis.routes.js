const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysis.controller');
const auth = require('../middleware/auth.middleware');
const optionalAuth = require('../middleware/optionalAuth.middleware');

// POST /api/analysis/analyze
// Use optionalAuth so guests can analyze, but logged-in users get their history saved.
router.post('/analyze', optionalAuth, analysisController.analyzeResume);

// POST /api/analysis/ats
router.post('/ats', analysisController.getATSScore);

// POST /api/analysis/match-jd
router.post('/match-jd', analysisController.matchJD);

// POST /api/analysis/suggestions
router.post('/suggestions', analysisController.getSuggestions);

// GET /api/analysis/history (Protected)
router.get('/history', auth, analysisController.getHistory);

// GET /api/analysis/dashboard (Protected)
router.get('/dashboard', auth, analysisController.getDashboard);

// GET /api/analysis/:id (Protected) - Get specific resume by ID
router.get('/:id', auth, analysisController.getResumeById);


module.exports = router;
