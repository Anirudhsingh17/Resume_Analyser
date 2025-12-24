const { extractSkills } = require('../utils/regex.util');

/**
 * Service to try and match resume skills against JD skills
 * @param {string} resumeText 
 * @param {string} jdText 
 * @returns {Object} Match percentage and detailed skill comparison
 */
const matchJobDescription = (resumeText, jdText) => {
    // 1. Extract skills from both texts
    const resumeSkills = extractSkills(resumeText || "");
    const jdSkills = extractSkills(jdText || "");

    // 2. Identify Matches
    // Convert to Set for faster lookup and uniqueness
    const resumeSkillSet = new Set(resumeSkills.map(s => s.toLowerCase()));
    const jdSkillSet = new Set(jdSkills.map(s => s.toLowerCase()));

    const matchedSkills = [];
    const missingSkills = [];

    jdSkillSet.forEach(skill => {
        if (resumeSkillSet.has(skill)) {
            matchedSkills.push(skill);
        } else {
            missingSkills.push(skill);
        }
    });

    // 3. Calculate Score
    // If JD has no skills found, we can't really score well on skills, fallback to 0 or manual check?
    // Let's assume JD always has some keywords. If 0, return 0.
    let matchPercentage = 0;
    if (jdSkillSet.size > 0) {
        matchPercentage = Math.round((matchedSkills.length / jdSkillSet.size) * 100);
    } else {
        // Fallback: If no specific skills found in JD, maybe simple Jaccard on words? 
        // For Level 2, skills matching is the primary requirement.
        matchPercentage = 0;
    }

    return {
        matchPercentage: matchPercentage,
        missingSkills: missingSkills,
        matchedSkills: matchedSkills
    };
};

module.exports = {
    matchJobDescription
};
