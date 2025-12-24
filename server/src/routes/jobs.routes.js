const express = require('express');
const router = express.Router();
const jobsController = require('../controllers/jobs.controller');
const auth = require('../middleware/auth.middleware');

// GET /api/jobs/recommendations - Get personalized recommendations (Protected)
router.get('/recommendations', auth, jobsController.getRecommendations);

// GET /api/jobs/search - Search jobs with filters
router.get('/search', jobsController.searchJobs);

// GET /api/jobs/:id - Get job details by ID
router.get('/:id', jobsController.getJobById);

module.exports = router;
