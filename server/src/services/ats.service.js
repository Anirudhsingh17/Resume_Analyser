const { extractEmail, extractPhone, extractSkills } = require('../utils/regex.util');

/**
 * Service to calculate parsed ATS score
 * @param {Object} parsedData { rawText, skills, email, phone }
 * @returns {Object} JSON result with score and recommendations
 */
const calculateATSScore = (parsedData) => {
    let score = 0;
    const missingKeywords = [];
    const recommendations = [];

    // 1. Contact Information Check (20 pts)
    if (parsedData.email) score += 10;
    else recommendations.push("Add an email address.");

    if (parsedData.phone) score += 10;
    else recommendations.push("Add a phone number.");

    // 2. Skill Check (40 pts)
    const skillCount = parsedData.skills ? parsedData.skills.length : 0;
    if (skillCount >= 5) score += 40;
    else if (skillCount >= 1) score += 20;
    else {
        recommendations.push("Add more technical skills relevant to your role.");
        missingKeywords.push("Technical Skills");
    }

    // 3. Content Length / Formatting Check (20 pts)
    const textLength = parsedData.rawText ? parsedData.rawText.length : 0;
    if (textLength > 500 && textLength < 4000) score += 20;
    else if (textLength > 100) score += 10;
    else recommendations.push("Resume is too short.");

    // 4. Section Keywords (Heuristic) (20 pts)
    const lowerText = parsedData.rawText ? parsedData.rawText.toLowerCase() : "";
    const essentialSections = ["experience", "education", "projects", "summary"];
    let sectionsFound = 0;

    essentialSections.forEach(sec => {
        if (lowerText.includes(sec)) sectionsFound++;
        else missingKeywords.push(sec.charAt(0).toUpperCase() + sec.slice(1) + " section");
    });

    // Award 5 points per section found (max 20)
    score += (sectionsFound * 5);

    return {
        atsScore: score,
        missingKeywords: missingKeywords,
        recommendations: recommendations
    };
};

module.exports = {
    calculateATSScore
};
