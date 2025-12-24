const { GoogleGenAI } = require('@google/genai');

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
// or can be passed explicitly: new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Clean up JSON string if it contains Markdown formatting
 * @param {string} text 
 * @returns {string} Cleaned JSON string
 */
const cleanJSON = (text) => {
    return text.replace(/```json/g, '').replace(/```/g, '').trim();
};

/**
 * Service to analyze resume text using Gemini AI
 * @param {string} resumeText 
 * @returns {Promise<Object>} Structured AI analysis
 */
const analyzeResume = async (resumeText) => {
    try {
        if (!resumeText) {
            throw new Error('No resume text provided for analysis');
        }

        const trimmedText = resumeText.substring(0, 6000);

        const prompt = `
        You are a Senior Technical Recruiter and Resume Analyzer.
        Analyze the following resume text and provide structured feedback.
        
        Resume Text:
        """
        ${trimmedText}
        """
        
        Output MUST be a valid JSON object with the following structure:
        {
            "summary": "Professional summary (3-4 lines)",
            "skillCategories": {
                "technical": ["List of technical skills"],
                "tools": ["List of tools/software"],
                "soft": ["List of soft skills"]
            },
            "experienceFeedback": "Constructive feedback on the experience section description and impact."
        }
        
        - Do not include any markdown formatting (like \`\`\`json).
        - Ensure strict JSON format.
        `;

        // The new SDK syntax 
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json" // New SDK supports JSON enforcement
            }
        });

        // Response structure might differ in new SDK, usually response.text or response.candidates[0]...
        // The user snippet used: console.log(response.text);
        // Let's assume response.text is a getter or property.
        const text = response.text; // or response.text() - needs verification, snippet says property?
        // Wait, snippet: console.log(response.text); -> property.
        // Old SDK: response.text(). 
        // New SDK (@google/genai) usually returns an object where .text is available or helper.
        // Let's assume .text based on user input.

        if (!text) throw new Error("Empty response from AI");

        try {
            const cleanedText = cleanJSON(text);
            const jsonResponse = JSON.parse(cleanedText);
            return jsonResponse;
        } catch (parseError) {
            console.error('Gemini JSON Parse Error:', parseError);
            throw new Error('AI analysis failed to generate valid JSON');
        }

    } catch (error) {
        console.error('Gemini Service Error:', error);
        throw error;
    }
};

/**
 * Service to generate resume improvement suggestions
 * @param {string} resumeText 
 * @returns {Promise<Object>} Improvements list
 */
const getSuggestions = async (resumeText) => {
    try {
        if (!resumeText) {
            throw new Error('No resume text provided');
        }

        const trimmedText = resumeText.substring(0, 6000);

        const prompt = `
        You are an expert Resume Editor.
        Review the following resume text and suggest specific improvements.
        
        Resume Text:
        """
        ${trimmedText}
        """
        
        Output MUST be a valid JSON object with the following structure:
        {
            "improvements": [
                {
                    "original": "The original weak sentence",
                    "suggested": "The improved, strong version"
                }
            ]
        }
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });

        const text = response.text;

        try {
            const cleanedText = cleanJSON(text);
            return JSON.parse(cleanedText);
        } catch (parseError) {
            console.error('Gemini Suggestion Parse Error:', parseError);
            throw new Error('AI suggestions failed to generate valid JSON');
        }

    } catch (error) {
        console.error('Gemini Suggestion Error:', error);
        throw error;
    }
};

module.exports = {
    analyzeResume,
    getSuggestions
};
