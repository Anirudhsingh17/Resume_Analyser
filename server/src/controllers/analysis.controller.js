const geminiService = require('../services/gemini.service');
const resumeParserService = require('../services/resumeParser.service');
const fs = require('fs');
const atsService = require('../services/ats.service');
const jdMatchService = require('../services/jdMatch.service');

const Resume = require('../models/Resume.model');

/**
 * Analyze resume directly from text (or file upload if we want to combine, 
 * but usually UI sends parsed text or we parse usually first).
 * 
 * For this API, let's support:
 * 1. Parse + Analyze in one go (upload file)
 * OR
 * 2. Analyze raw text sent in body (if frontend parses first or edits text)
 * 
 * Prompt implies "AI Calls" separate from "Resume Upload", but usually integrated.
 * Level 5 mentions "Latest Analysis", implying storage.
 * 
 * Let's implement an endpoint that takes rawText as input, 
 * assuming the frontend already called /upload and got the text.
 * OR, we can allow re-uploading here.
 * 
 * Let's go with: POST /analyze
 * Body: { text: "..." }
 */
const analyzeResume = async (req, res) => {
    try {
        const { text, parsedData } = req.body; // Expect parsedData to save complete record

        if (!text || text.trim().length === 0) {
            return res.status(400).json({ error: 'Resume text is required in the request body' });
        }

        // 1. Run AI Analysis
        const aiAnalysis = await geminiService.analyzeResume(text);

        // 2. Run ATS Score (to save complete record)
        let atsResult = { atsScore: 0, missingKeywords: [], recommendations: [] };
        if (parsedData) {
            // Re-construct minimal parsed object if needed, or pass as is
            atsResult = atsService.calculateATSScore({ ...parsedData, rawText: text });
        }

        // 3. Save to DB if user is authenticated
        let savedResume = null;
        if (req.user && req.user.userId) {
            try {
                // If parsedData is missing, we can still save what we have
                const resumeData = {
                    user: req.user.userId,
                    fileName: parsedData?.fileName || "Unknown File",
                    rawText: text,
                    parsedData: parsedData || {},
                    analysis: aiAnalysis,
                    atsScore: atsResult.atsScore,
                    missingKeywords: atsResult.missingKeywords,
                    recommendations: atsResult.recommendations
                };

                savedResume = new Resume(resumeData);
                await savedResume.save();
            } catch (dbError) {
                console.error("Failed to save resume:", dbError);
                // Don't fail the request, just log
            }
        }

        // Return combined result
        res.status(200).json({
            analysis: aiAnalysis,
            ats: atsResult,
            resumeId: savedResume ? savedResume._id : null
        });

    } catch (error) {
        console.error('Analysis Controller Error:', error);
        res.status(500).json({
            error: 'AI Analysis failed',
            details: error.message
        });
    }
};

/**
 * Calculate ATS Score
 * Body: { parsedData: { ... } } OR { text: "..." }
 * Better to accept raw text and re-parse or accept full parsed object.
 * Let's accept parsed keys for now for simplicity, or re-extract from text.
 * The Prompt Level 2 ATS Output requires: { atsScore, missingKeywords, recommendations }
 */
const getATSScore = async (req, res) => {
    try {
        const { resumeData } = req.body; // Expecting object with specific keys from Level 0

        // Robustness: If they send just text, we should probably parse it quickly
        // But let's assume valid Level 0 output is passed back, or we re-use parser logic.
        // For simplicity:
        if (!resumeData) {
            return res.status(400).json({ error: 'Resume data is required' });
        }

        const result = atsService.calculateATSScore(resumeData);
        res.status(200).json(result);

    } catch (error) {
        console.error('ATS Error:', error);
        res.status(500).json({ error: 'ATS calculation failed' });
    }
};

/**
 * Match Job Description
 * Body: { resumeText: "...", jdText: "..." }
 */
const matchJD = async (req, res) => {
    try {
        const { resumeText, jdText } = req.body;

        if (!resumeText || !jdText) {
            return res.status(400).json({ error: 'Both resumeText and jdText are required' });
        }

        const result = jdMatchService.matchJobDescription(resumeText, jdText);
        res.status(200).json(result);

    } catch (error) {
        console.error('JD Match Error:', error);
        res.status(500).json({ error: 'Job Description match failed' });
    }
};

// ... existing matchJD ...

/**
 * Get Resume Suggestions
 * Body: { text: "..." }
 */
const getSuggestions = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || text.trim().length === 0) {
            return res.status(400).json({ error: 'Resume text is required' });
        }

        const suggestions = await geminiService.getSuggestions(text);
        res.status(200).json(suggestions);

    } catch (error) {
        console.error('Suggestion Error:', error);
        res.status(500).json({ error: 'Failed to generate suggestions' });
    }
};

/**
 * Get Resume History (Level 5)
 */
const getHistory = async (req, res) => {
    try {
        const userId = req.user.userId;
        const history = await Resume.find({ user: userId })
            .select('fileName atsScore createdAt')
            .sort({ createdAt: -1 });
        res.status(200).json(history);
    } catch (error) {
        console.error('History Error:', error);
        res.status(500).json({ error: 'Failed to fetch history' });
    }
};

/**
 * Get Dashboard Data (Level 5)
 * Returns latest analysis, improvement checklist, scores
 */
const getDashboard = async (req, res) => {
    try {
        const userId = req.user.userId;
        const resumes = await Resume.find({ user: userId }).sort({ createdAt: -1 }).limit(10); // last 10

        if (resumes.length === 0) {
            return res.status(200).json({
                latestScore: 0,
                previousScores: [],
                pendingImprovements: []
            });
        }

        const latest = resumes[0];
        const previousScores = resumes.map(r => r.atsScore);

        // Helper to aggregate improvements from latest
        // Recommendations from ATS + Feedback from AI
        const pendingImprovements = [
            ...(latest.recommendations || []),
            ...(latest.analysis?.experienceFeedback ? [latest.analysis.experienceFeedback] : [])
        ];

        res.status(200).json({
            latestScore: latest.atsScore,
            previousScores: previousScores,
            pendingImprovements: pendingImprovements,
            latestResumeId: latest._id
        });

    } catch (error) {
        console.error('Dashboard Error:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
};

/**
 * Get a specific resume by ID
 * GET /api/analysis/:id
 */
const getResumeById = async (req, res) => {
    try {
        const userId = req.user.userId;
        const resumeId = req.params.id;

        const resume = await Resume.findOne({ _id: resumeId, user: userId });

        if (!resume) {
            return res.status(404).json({ error: 'Resume not found' });
        }

        res.status(200).json(resume);
    } catch (error) {
        console.error('Error fetching resume:', error);
        res.status(500).json({ error: 'Failed to fetch resume' });
    }
};

module.exports = {
    analyzeResume,
    getATSScore,
    matchJD,
    getSuggestions,
    getHistory,
    getDashboard,
    getResumeById
};
