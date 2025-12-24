const resumeParserService = require('../services/resumeParser.service');
const fs = require('fs');

/**
 * Handle resume upload and parsing
 * @param {Object} req 
 * @param {Object} res 
 */
const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No resume file uploaded' });
        }

        // Cloudinary storage provides 'path' as the secure URL, and 'mimetype' is on file object
        const filePath = req.file.path;
        const mimeType = req.file.mimetype;

        const parsedData = await resumeParserService.parseResume(filePath, mimeType);

        // Level 0 Strict Output Format
        const response = {
            name: parsedData.name,
            email: parsedData.email,
            phone: parsedData.phone,
            skills: parsedData.skills,
            rawText: parsedData.rawText
        };

        // Clean up uploaded file? 
        // Requirements say "store file temporarily", does not explicitly say delete. 
        // But usually we keep it if we are going to store it later (Level 6).
        // For now, we leave it in 'uploads/'.

        res.status(200).json(response);

    } catch (error) {
        // cleanup file if error?
        // if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);

        console.error('Controller Error:', error);
        res.status(500).json({
            error: 'Resume parsing failed',
            details: error.message
        });
    }
};

module.exports = {
    uploadResume
};
