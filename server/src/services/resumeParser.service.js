const fs = require('fs');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const regexUtil = require('../utils/regex.util');
const axios = require('axios');

/**
 * Extract raw text from a PDF or DOCX file.
 * Handles both local file paths and Cloudinary URLs.
 */
const extractText = async (filePath, mimeType) => {
    let dataBuffer;

    console.log(`[DEBUG] Extracting text from: ${filePath} (${mimeType})`);

    try {
        if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
            // Fetch file from Cloudinary/URL
            console.log('[DEBUG] Fetching from URL...');
            const response = await axios.get(filePath, { responseType: 'arraybuffer' });
            dataBuffer = Buffer.from(response.data);
            console.log(`[DEBUG] Fetched ${dataBuffer.length} bytes.`);
        } else {
            // Read from local file system (fallback)
            if (fs.existsSync(filePath)) {
                dataBuffer = fs.readFileSync(filePath);
            } else {
                throw new Error(`File not found: ${filePath}`);
            }
        }

        if (mimeType === 'application/pdf') {
            console.log('[DEBUG] Parsing PDF...');
            // Check if pdf is a function
            if (typeof pdf !== 'function') {
                console.error('[DEBUG] pdf-parse is not a function:', pdf);
                throw new Error('pdf-parse library is not correctly imported');
            }
            const data = await pdf(dataBuffer);
            return data.text;
        } else if (
            mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
            mimeType === 'application/msword'
        ) {
            console.log('[DEBUG] Parsing DOCX...');
            const result = await mammoth.extractRawText({ buffer: dataBuffer });
            return result.value;
        } else {
            throw new Error('Unsupported file type');
        }
    } catch (error) {
        console.error('Text Extraction Error Details:', error);
        throw new Error(`Failed to extract text: ${error.message}`);
    }
};

/**
 * Parse Resume: Extract text + Regex Parsing
 * @param {string} filePath - Absolute path or URL
 * @param {string} mimeType - File MIME type
 * @returns {Object} Structured data { rawText, name, email, ... }
 */
const parseResume = async (filePath, mimeType) => {
    try {
        // 1. Extract Raw Text
        const rawText = await extractText(filePath, mimeType);

        // 2. Regex Parsing (Name, Email, Phone, Skills)
        const email = regexUtil.extractEmail(rawText);
        const phone = regexUtil.extractPhone(rawText);
        const name = regexUtil.extractName(rawText); // Basic heuristic
        const skills = regexUtil.extractSkills(rawText);

        return {
            rawText,
            name,
            email,
            phone,
            skills
        };
    } catch (error) {
        throw error;
    }
};

module.exports = {
    parseResume
};
