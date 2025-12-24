require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

async function listModels() {
    console.log("Testing Model Availability with @google/genai SDK...");
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const modelsToTest = ["gemini-2.5-flash", "gemini-2.0-flash-exp", "gemini-1.5-flash", "gemini-1.5-flash-001"];

        for (const modelName of modelsToTest) {
            console.log(`\nChecking: ${modelName}`);
            try {
                const response = await ai.models.generateContent({
                    model: modelName,
                    contents: "Hello, are you there?",
                });
                console.log(`✅ SUCCESS: ${modelName} is working.`);
                // console.log(`Response: ${response.text}`); 
                return; // Found a working one
            } catch (error) {
                console.log(`❌ FAILED: ${modelName}`);
                // Basic error message clean up
                console.log(`Error: ${error.message}`);
            }
        }

    } catch (error) {
        console.error("Fatal Error:", error);
    }
}

listModels();
