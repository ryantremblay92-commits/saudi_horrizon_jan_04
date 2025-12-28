import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

async function testModels() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

    const testModels = [
        "gemini-pro",
        "gemini-pro-vision",
        "gemini-1.0-pro",
        "gemini-1.5-pro",
        "gemini-1.5-flash"
    ];

    console.log("Testing Gemini Models:");
    console.log("======================");

    for (const modelName of testModels) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            console.log(`✅ ${modelName}: Available`);
        } catch (error) {
            console.log(`❌ ${modelName}: Not available - ${(error as Error).message}`);
        }
    }
}

testModels();
