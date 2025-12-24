const axios = require('axios');

/**
 * External Job Service - RapidAPI JSearch
 * Fetches real job listings from LinkedIn, Indeed, Glassdoor, etc.
 */

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || 'jsearch.p.rapidapi.com';

// In-memory cache to reduce API calls
const cache = {
    data: null,
    timestamp: null,
    TTL: 24 * 60 * 60 * 1000 // 24 hours
};

/**
 * Search jobs using JSearch API
 */
const searchJobs = async (query, location = 'India', options = {}) => {
    try {
        const {
            page = 1,
            num_pages = 1,
            date_posted = 'month', // all, today, 3days, week, month
            employment_types = null // FULLTIME, PARTTIME, CONTRACTOR, INTERN
        } = options;

        // Build query string
        const searchQuery = `${query} in ${location}`;

        const params = {
            query: searchQuery,
            page: page.toString(),
            num_pages: num_pages.toString(),
            date_posted
        };

        if (employment_types) {
            params.employment_types = employment_types;
        }

        console.log('🔍 Fetching jobs from JSearch API:', searchQuery);

        const response = await axios.get('https://jsearch.p.rapidapi.com/search', {
            params,
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST
            },
            timeout: 10000 // 10 second timeout
        });

        if (response.data && response.data.data) {
            console.log(`✅ Found ${response.data.data.length} real jobs`);
            return response.data.data;
        }

        return [];
    } catch (error) {
        console.error('❌ JSearch API Error:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
        throw error;
    }
};

/**
 * Get recommended jobs based on skills and location
 */
const getRecommendedJobs = async (skills = [], location = 'India', experienceLevel = 'Mid') => {
    try {
        // Check cache first
        const cacheKey = `${skills.join(',')}_${location}_${experienceLevel}`;
        if (cache.data && cache.data[cacheKey] && (Date.now() - cache.timestamp < cache.TTL)) {
            console.log('📦 Returning cached jobs');
            return cache.data[cacheKey];
        }

        // Build search query from top skills
        const topSkills = skills.slice(0, 3).join(' OR ');
        const query = topSkills || 'Software Developer';

        // Map experience level to search terms
        const experienceMap = {
            'Entry': 'Junior OR Entry Level',
            'Mid': 'Mid Level OR Experienced',
            'Senior': 'Senior OR Lead'
        };

        const fullQuery = `${query} ${experienceMap[experienceLevel] || ''}`;

        const jobs = await searchJobs(fullQuery, location, {
            num_pages: 1,
            date_posted: 'month'
        });

        // Cache the results
        if (!cache.data) cache.data = {};
        cache.data[cacheKey] = jobs;
        cache.timestamp = Date.now();

        return jobs;
    } catch (error) {
        console.error('Error getting recommended jobs:', error.message);
        throw error;
    }
};

/**
 * Transform JSearch job format to our internal format
 */
const transformJob = (job) => {
    return {
        id: job.job_id,
        title: job.job_title,
        company: job.employer_name,
        location: job.job_city && job.job_country
            ? `${job.job_city}, ${job.job_country}`
            : job.job_country || 'Remote',
        type: job.job_employment_type || 'Full-time',
        experience: determineExperienceLevel(job.job_title, job.job_description),
        skills: extractSkills(job.job_description),
        salary: job.job_salary || job.job_min_salary
            ? `${job.job_min_salary || 'N/A'} - ${job.job_max_salary || 'N/A'}`
            : 'Not specified',
        description: job.job_description || 'No description available',
        posted: new Date(job.job_posted_at_timestamp * 1000),
        postedDaysAgo: Math.floor((Date.now() - (job.job_posted_at_timestamp * 1000)) / (24 * 60 * 60 * 1000)),
        url: job.job_apply_link,
        source: 'JSearch API',
        employerLogo: job.employer_logo,
        isRemote: job.job_is_remote || false
    };
};

/**
 * Determine experience level from job title and description
 */
const determineExperienceLevel = (title, description) => {
    const text = `${title} ${description}`.toLowerCase();

    if (text.includes('senior') || text.includes('lead') || text.includes('principal')) {
        return 'Senior';
    }
    if (text.includes('junior') || text.includes('entry') || text.includes('intern')) {
        return 'Entry';
    }
    return 'Mid';
};

/**
 * Extract common tech skills from job description
 */
const extractSkills = (description) => {
    if (!description) return [];

    const commonSkills = [
        'React', 'Angular', 'Vue', 'Node.js', 'Python', 'Java', 'JavaScript',
        'TypeScript', 'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'SQL',
        'MongoDB', 'PostgreSQL', 'Redis', 'GraphQL', 'REST API', 'Git',
        'CI/CD', 'Agile', 'Microservices', 'Machine Learning', 'AI',
        'Django', 'Flask', 'Spring Boot', 'Express', 'Next.js'
    ];

    const foundSkills = commonSkills.filter(skill =>
        description.toLowerCase().includes(skill.toLowerCase())
    );

    return foundSkills.slice(0, 6); // Return max 6 skills
};

/**
 * Clear cache (useful for testing)
 */
const clearCache = () => {
    cache.data = null;
    cache.timestamp = null;
    console.log('🗑️ Cache cleared');
};

module.exports = {
    searchJobs,
    getRecommendedJobs,
    transformJob,
    clearCache
};
