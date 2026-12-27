'use strict';

const { GoogleGenAI } = require('@google/genai');

if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured.');
}

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const generateBusinessSummary = async (business) => {
    const prompt = `
        You are a professional CRM business analyst.

        Analyze the following business information:

        Business name: ${business.name}
        Sector: ${business.sector || 'Not specified'}
        Municipality: ${business.municipality || 'Not specified'}
        Business size: ${business.business_size || 'Not specified'}
        Description: ${business.description || 'Not specified'}

        Provide:
        1. Business overview.
        2. Potential business opportunities.
        3. Recommended next steps.

        Keep the response professional, clear and concise.
    `;

    try {
        console.log('Sending request to Gemini...');

        const response = await ai.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: prompt
        });

        console.log('Gemini response received.');

        if (!response.output_text) {
            throw new Error('Gemini returned an empty response.');
        }

        return response.output_text;

    } catch (error) {
        console.error('Gemini API error:', error.message);
        throw error;
    }
};

module.exports = {
    generateBusinessSummary
};
