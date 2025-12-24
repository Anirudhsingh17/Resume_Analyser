/**
 * Recommendation Service
 * Matches user resume data with job listings and calculates relevance scores
 */

/**
 * Calculate skill match percentage
 */
const calculateSkillMatch = (userSkills, requiredSkills) => {
    if (!requiredSkills || requiredSkills.length === 0) return 0;
    if (!userSkills || userSkills.length === 0) return 0;

    // Normalize skills to lowercase for comparison
    const normalizedUserSkills = userSkills.map(s => s.toLowerCase().trim());
    const normalizedRequiredSkills = requiredSkills.map(s => s.toLowerCase().trim());

    // Count matching skills
    const matchedSkills = normalizedRequiredSkills.filter(reqSkill =>
        normalizedUserSkills.some(userSkill =>
            userSkill.includes(reqSkill) || reqSkill.includes(userSkill)
        )
    );

    return (matchedSkills.length / normalizedRequiredSkills.length) * 100;
};

/**
 * Calculate experience level match
 */
const calculateExperienceMatch = (userExperience, jobExperience) => {
    const levels = { 'Entry': 1, 'Mid': 2, 'Senior': 3 };

    if (!userExperience || !jobExperience) return 50;

    const userLevel = levels[userExperience] || 2;
    const jobLevel = levels[jobExperience] || 2;

    if (userLevel === jobLevel) return 100;
    if (Math.abs(userLevel - jobLevel) === 1) return 70;
    return 40;
};

/**
 * Calculate recency score (newer jobs score higher)
 */
const calculateRecencyScore = (postedDaysAgo) => {
    if (postedDaysAgo <= 7) return 100;
    if (postedDaysAgo <= 30) return 70;
    if (postedDaysAgo <= 60) return 50;
    return 30;
};

/**
 * Calculate overall relevance score
 */
const calculateRelevanceScore = (skillMatch, experienceMatch, recencyScore) => {
    // Weighted formula: Skills (70%), Experience (20%), Recency (10%)
    return Math.round(
        (skillMatch * 0.7) + (experienceMatch * 0.2) + (recencyScore * 0.1)
    );
};

/**
 * Get recommended jobs for a user based on their resume
 */
const recommendJobs = (userData, jobs, options = {}) => {
    const {
        limit = 20,
        minScore = 30,
        filters = {}
    } = options;

    // Extract user data
    const userSkills = userData.skills || [];
    const userExperience = userData.experienceLevel || 'Mid';

    // Calculate scores for each job
    const scoredJobs = jobs.map(job => {
        const skillMatch = calculateSkillMatch(userSkills, job.skills);
        const experienceMatch = calculateExperienceMatch(userExperience, job.experience);
        const recencyScore = calculateRecencyScore(job.postedDaysAgo || 30);
        const relevanceScore = calculateRelevanceScore(skillMatch, experienceMatch, recencyScore);

        // Identify matched skills
        const normalizedUserSkills = userSkills.map(s => s.toLowerCase().trim());
        const matchedSkills = job.skills.filter(jobSkill =>
            normalizedUserSkills.some(userSkill =>
                userSkill.toLowerCase().includes(jobSkill.toLowerCase()) ||
                jobSkill.toLowerCase().includes(userSkill.toLowerCase())
            )
        );

        const missingSkills = job.skills.filter(jobSkill =>
            !matchedSkills.some(ms => ms.toLowerCase() === jobSkill.toLowerCase())
        );

        return {
            ...job,
            matchScore: relevanceScore,
            skillMatch: Math.round(skillMatch),
            experienceMatch: Math.round(experienceMatch),
            matchedSkills,
            missingSkills,
            matchReason: generateMatchReason(skillMatch, experienceMatch, matchedSkills.length)
        };
    });

    // Filter by minimum score
    let filteredJobs = scoredJobs.filter(job => job.matchScore >= minScore);

    // Sort by relevance score (highest first)
    filteredJobs.sort((a, b) => b.matchScore - a.matchScore);

    // Apply limit
    return filteredJobs.slice(0, limit);
};

/**
 * Generate human-readable match reason
 */
const generateMatchReason = (skillMatch, experienceMatch, matchedCount) => {
    if (skillMatch >= 80 && experienceMatch >= 80) {
        return `Excellent match! You have ${matchedCount} matching skills and the right experience level.`;
    } else if (skillMatch >= 60) {
        return `Good match! ${matchedCount} of your skills align with this role.`;
    } else if (skillMatch >= 40) {
        return `Moderate match. Some of your skills are relevant to this position.`;
    } else {
        return `You may need to develop additional skills for this role.`;
    }
};

module.exports = {
    recommendJobs,
    calculateSkillMatch,
    calculateExperienceMatch,
    calculateRecencyScore,
    calculateRelevanceScore
};
