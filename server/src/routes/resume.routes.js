const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload.middleware');
const resumeController = require('../controllers/resume.controller');

// POST /api/resume/upload
router.post('/upload', upload.single('resume'), resumeController.uploadResume);

module.exports = router;
