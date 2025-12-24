const jobService = require('../services/job.service');
const externalJobService = require('../services/externalJob.service');
const recommendationService = require('../services/recommendation.service');
const Resume = require('../models/Resume.model');

/**
 * GET /api/jobs/recommendations
 * Get personalized job recommendations based on user's resume
 * Uses REAL jobs from JSearch API (LinkedIn, Indeed, etc.)
 */
const getRecommendations = async (req, res) => {
    try {
        const userId = req.user.userId;

        // Get user's latest resume data
        const latestResume = await Resume.findOne({ user: userId })
            .sort({ createdAt: -1 })
            .select('skills experience education name');

        if (!latestResume) {
            return res.status(404).json({
                error: 'No resume found. Please upload a resume first.'
            });
        }

        // Determine experience level from resume
        const experienceLevel = determineExperienceLevel(latestResume.experience);

        // Prepare user data for matching
        const userData = {
            skills: latestResume.skills || [],
            experienceLevel,
            name: latestResume.name
        };

        let jobs = [];
        let source = 'unknown';

        try {
            // 1. Try to get REAL jobs from JSearch API
            console.log('🌐 Fetching REAL jobs from JSearch API...');
            const realJobs = await externalJobService.getRecommendedJobs(
                userData.skills,
                req.query.location || 'India',
                experienceLevel
            );

            // Transform to our format
            jobs = realJobs.map(job => externalJobService.transformJob(job));
            source = 'real';
            console.log(`✅ Successfully fetched ${jobs.length} REAL jobs`);

        } catch (error) {
            // 2. Fallback to mock jobs if API fails
            console.warn('⚠️  JSearch API failed, falling back to mock data:', error.message);
            jobs = jobService.getAllJobs();
            source = 'mock';
        }

        // 3. Apply recommendation algorithm
        const options = {
            limit: parseInt(req.query.limit) || 20,
            minScore: parseInt(req.query.minScore) || 30
        };

        const recommendations = recommendationService.recommendJobs(
            userData,
            jobs,
            options
        );

        res.status(200).json({
            total: recommendations.length,
            source, // 'real' or 'mock'
            recommendations
        });

    } catch (error) {
        console.error('Recommendation Error:', error);
        res.status(500).json({ error: 'Failed to get recommendations' });
    }
};

/**
 * GET /api/jobs/search
 * Search jobs with filters
 * Uses REAL jobs from JSearch API
 */
const searchJobs = async (req, res) => {
    try {
        const query = req.query.q || 'Software Developer';
        const location = req.query.location || 'India';

        let jobs = [];
        let source = 'unknown';

        try {
            // Try real API first
            console.log(`🔍 Searching real jobs: "${query}" in ${location}`);
            const realJobs = await externalJobService.searchJobs(query, location, {
                employment_types: req.query.type ? mapJobType(req.query.type) : null,
                date_posted: req.query.datePosted || 'month'
            });

            jobs = realJobs.map(job => externalJobService.transformJob(job));
            source = 'real';
            console.log(`✅ Found ${jobs.length} REAL jobs`);

        } catch (error) {
            // Fallback to mock
            console.warn('⚠️  JSearch API failed, using mock data:', error.message);
            const filters = {
                query: req.query.q,
                location: req.query.location,
                type: req.query.type,
                experience: req.query.experience,
                skills: req.query.skills ? req.query.skills.split(',') : null
            };
            jobs = jobService.searchJobs(filters);
            source = 'mock';
        }

        res.status(200).json({
            total: jobs.length,
            source,
            jobs
        });

    } catch (error) {
        console.error('Search Error:', error);
        res.status(500).json({ error: 'Failed to search jobs' });
    }
};

/**
 * GET /api/jobs/:id
 * Get job details by ID
 */
const getJobById = async (req, res) => {
    try {
        // Try mock jobs first (for backward compatibility)
        let job = jobService.getJobById(req.params.id);

        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }

        res.status(200).json(job);

    } catch (error) {
        console.error('Get Job Error:', error);
        res.status(500).json({ error: 'Failed to get job details' });
    }
};

/**
 * Helper: Map our job type to JSearch API format
 */
const mapJobType = (type) => {
    const typeMap = {
        'Full-time': 'FULLTIME',
        'Part-time': 'PARTTIME',
        'Contract': 'CONTRACTOR',
        'Internship': 'INTERN'
    };
    return typeMap[type] || null;
};

/**
 * Helper: Determine experience level from resume experience array
 */
const determineExperienceLevel = (experience) => {
    if (!experience || experience.length === 0) return 'Entry';

    // Calculate total years of experience
    const totalYears = experience.reduce((sum, exp) => {
        const years = parseInt(exp.duration) || 1;
        return sum + years;
    }, 0);

    if (totalYears < 2) return 'Entry';
    if (totalYears < 5) return 'Mid';
    return 'Senior';
};

module.exports = {
    getRecommendations,
    searchJobs,
    getJobById
};
