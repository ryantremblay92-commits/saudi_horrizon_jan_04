import { processChat } from './services/chatbotService';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

async function testGemini() {
    try {
        if (process.env.DATABASE_URL) {
            await mongoose.connect(process.env.DATABASE_URL);
            console.log("Connected to DB");
        } else {
            console.log("No DATABASE_URL found");
        }

        const messages = [{ role: 'user', content: 'Hello' }];
        console.log("Sending message...", messages);

        const reply = await processChat('test-user-id', messages);
        console.log("\n--- Gemini Reply ---\n");
        console.log(reply);
        console.log("\n--------------------\n");

    } catch (error) {
        console.error("Test Error:", error);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from DB");
        process.exit(0);
    }
}

testGemini();
