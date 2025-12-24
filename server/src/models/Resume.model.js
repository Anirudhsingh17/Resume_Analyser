const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    rawText: {
        type: String
        // optional, might be large
    },

    // Level 0 Data
    parsedData: {
        name: String,
        email: String,
        phone: String,
        skills: [String]
    },

    // Level 1 Data (AI Analysis)
    analysis: {
        summary: String,
        skillCategories: {
            technical: [String],
            tools: [String],
            soft: [String]
        },
        experienceFeedback: String
    },

    // Level 2 Data (ATS)
    atsScore: {
        type: Number,
        default: 0
    },
    missingKeywords: [String],
    recommendations: [String],

    // Level 5 Support (Date)
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Resume', resumeSchema);
