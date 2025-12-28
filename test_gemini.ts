import { processChat } from './server/services/chatbotService';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: './server/.env' });

async function testGemini() {
    try {
        // Mock DB connection if needed (chatbot use tools that query DB)
        // For simple greeting it might not need DB, but let's connect
        if (process.env.DATABASE_URL) {
            await mongoose.connect(process.env.DATABASE_URL);
            console.log("Connected to DB");
        }

        const messages = [{ role: 'user', content: 'Hello, do you have any radiators?' }];
        console.log("Sending message...", messages);

        const reply = await processChat('test-user', messages);
        console.log("\n--- Gemini Reply ---\n");
        console.log(reply);
        console.log("\n--------------------\n");

        process.exit(0);
    } catch (error) {
        console.error("Test Error:", error);
        process.exit(1);
    }
}

testGemini();
