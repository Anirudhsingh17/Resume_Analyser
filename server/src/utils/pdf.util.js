const fs = require('fs');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const path = require('path');

/**
 * Extracts text from a PDF file
 * @param {string} filePath 
 * @returns {Promise<string>} Extracted text
 */
const extractFromPDF = async (filePath) => {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
};

/**
 * Extracts text from a DOCX file
 * @param {string} filePath 
 * @returns {Promise<string>} Extracted text
 */
const extractFromDOCX = async (filePath) => {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
};

/**
 * extract text based on file extension
 * @param {string} filePath 
 * @returns {Promise<string>} Extracted text
 */
const extractText = async (filePath) => {
    const ext = path.extname(filePath).toLowerCase();

    if (ext === '.pdf') {
        return await extractFromPDF(filePath);
    } else if (ext === '.docx' || ext === '.doc') {
        return await extractFromDOCX(filePath);
    } else {
        throw new Error('Unsupported file type for text extraction');
    }
};

module.exports = {
    extractText
};
