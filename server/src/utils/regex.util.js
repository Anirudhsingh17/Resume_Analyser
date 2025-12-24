/**
 * Regex patterns for extracting information from resume text.
 */

// Email Regex
const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;

// Phone Regex (Formats: (123) 456-7890, 123-456-7890, 123 456 7890, +1 123 456 7890)
const phoneRegex = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/g;

// Basic Skills List (Static for Level 0)
const skillsList = [
    // Languages
    'javascript', 'python', 'java', 'c++', 'typescript', 'go', 'ruby', 'swift', 'kotlin', 'php', 'rust',
    // Frontend
    'react', 'angular', 'vue', 'html', 'css', 'sass', 'tailwind', 'bootstrap', 'next.js', 'redux',
    // Backend
    'node.js', 'express', 'django', 'flask', 'spring boot', 'laravel', 'fastapi',
    // Database
    'mongodb', 'sql', 'mysql', 'postgresql', 'redis', 'firebase', 'elasticsearch',
    // Cloud/DevOps
    'aws', 'azure', 'google cloud', 'docker', 'kubernetes', 'jenkins', 'git', 'github', 'gitlab', 'ci/cd',
    // Other
    'machine learning', 'ai', 'data analysis', 'agile', 'scrum', 'rest api', 'graphql'
];

/**
 * Extracts emails from text
 * @param {string} text 
 * @returns {string|null} First found email or null
 */
const extractEmail = (text) => {
    const matches = text.match(emailRegex);
    return matches ? matches[0] : null; // Return first match only as primary email
};

/**
 * Extracts phone numbers from text
 * @param {string} text 
 * @returns {string|null} First found phone number or null
 */
const extractPhone = (text) => {
    const matches = text.match(phoneRegex);
    return matches ? matches[0] : null;
};

/**
 * Extracts skills from text based on a static list
 * @param {string} text 
 * @returns {string[]} Array of unique matched skills
 */
const extractSkills = (text) => {
    const lowerText = text.toLowerCase();
    const foundSkills = new Set();

    skillsList.forEach(skill => {
        // Ensure we match the whole word/term to avoid false positives (e.g., 'go' in 'good')
        // Escaping special regex characters in skill name if any (like C++)
        const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`\\b${escapedSkill}\\b`, 'i');

        // Special handling for C++ or other non-word boundary cases might be needed, 
        // but for now simple inclusion check or boundary check is fine for Level 0
        if (regex.test(lowerText) || lowerText.includes(skill)) {
            // Simple include check is safer for things like "c++" or "node.js" which might fail \b checks
            // Let's refine: Split text by non-alphanumeric chars and check inclusion?
            // For known list, simple includes is OK but risky for "go".
            // Let's stick to a robust regex or simple includes for MVP Level 0.

            // Improved: Check word boundary for simple words, direct check for symbols
            if (skill === 'c++' || skill === 'node.js') {
                if (lowerText.includes(skill)) foundSkills.add(skill);
            } else {
                if (new RegExp(`\\b${escapedSkill}\\b`, 'i').test(lowerText)) {
                    foundSkills.add(skill);
                }
            }
        }
    });

    return Array.from(foundSkills);
};

/**
 * Extracts a potential name from text (Heuristic: First few lines, Capitalized)
 * @param {string} text 
 * @returns {string} Estimated name or "Unknown"
 */
const extractName = (text) => {
    // Simple Heuristic: Look at the first 3 lines
    const lines = text.split('\n').slice(0, 3);
    for (const line of lines) {
        const cleanLine = line.trim();
        // Assume name is 2-4 words, mostly letters, and not silly things like "Resume"
        if (cleanLine.length > 0 && cleanLine.length < 50 && !cleanLine.toLowerCase().includes('resume')) {
            return cleanLine;
        }
    }
    return "Unknown Candidate";
};

module.exports = {
    extractEmail,
    extractPhone,
    extractSkills,
    extractName
};
