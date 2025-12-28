import express from 'express';
import { Request, Response } from 'express';
import { processChat } from '../services/chatbotService';
import User from '../models/User';

const router = express.Router();

// Get active user from request (middleware should have populated this i.e req.user or via token)
// For now, we assume auth middleware is running, but let's be safe.

router.post('/message', async (req: Request, res: Response) => {
    const { message, history } = req.body;
    // @ts-ignore
    const userId = req.user?._id || req.body.userId; // Fallback if auth middleware not standard

    if (!message) {
        res.status(400).json({ error: "Message is required" });
        return;
    }

    try {
        // Construct valid message history for OpenAI
        const conversation = history || [];
        conversation.push({ role: "user", content: message });

        // Add system prompt to guide behavior
        const systemPrompt = {
            role: "system",
            content: `You are the intelligent assistant for 'Saudi Horizon'. 
        You help users find construction machinery parts, book services, and manage orders.
        - Be professional, concise, and helpful.
        - When showing products, summarize key specs and price.
        - If a user wants to buy, guide them to the product page (mock link /product/:id).
        - For appointments, assume the user is authenticated.`
        };

        const fullMessages = [systemPrompt, ...conversation];

        const reply = await processChat(userId, fullMessages);

        res.json({ reply });
    } catch (error: any) {
        console.error("Chat route error:", error);
        res.status(500).json({ error: "Failed to process chat" });
    }
});

export default router;
