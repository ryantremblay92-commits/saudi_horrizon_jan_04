import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import dotenv from 'dotenv';
import Product from '../models/Product';
import ServiceRequest from '../models/ServiceRequest';
import Complaint from '../models/Complaint';
import Promotion from '../models/Promotion';

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// Helper to define tools for Gemini
const toolsDefinition: any = [
    {
        functionDeclarations: [
            {
                name: "search_products",
                description: "Search for products by name, category, or generic query. Returns availability and basic specs.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        query: { type: SchemaType.STRING, description: "The search keyword (e.g., 'radiator', 'brake pads')" },
                        category: { type: SchemaType.STRING, description: "Optional category filter" }
                    },
                    required: ["query"]
                }
            },
            {
                name: "check_stock_levels",
                description: "Check specific stock quantity for a given product ID or exact name.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        productId: { type: SchemaType.STRING },
                        productName: { type: SchemaType.STRING }
                    }
                }
            },
            {
                name: "create_service_request",
                description: "Schedule a service appointment or machine check.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        machine: { type: SchemaType.STRING, description: "The machine model or name" },
                        issue: { type: SchemaType.STRING, description: "Description of the problem" },
                        preferredTime: { type: SchemaType.STRING, description: "ISO date string or description of preferred time" }
                    },
                    required: ["machine", "issue"]
                }
            },
            {
                name: "create_complaint_ticket",
                description: "File a formal complaint or issue ticket.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        subject: { type: SchemaType.STRING, description: "Brief subject of the complaint" },
                        description: { type: SchemaType.STRING, description: "Detailed description" }
                    },
                    required: ["subject", "description"]
                }
            },
            {
                name: "get_active_promotions",
                description: "Get list of currently active promotions and coupon codes.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {}
                }
            }
        ]
    }
];

export async function processChat(userId: string, messages: any[]) {
    try {
        // Convert OpenAI-style messages to Gemini history if needed, 
        // but for simplicity in this turn-based function, we might just pass the last message 
        // with history constructed.
        // However, Gemini's `startChat` is better for history.

        // Transform messages to Gemini format: { role: 'user' | 'model', parts: [{ text: ... }] }
        // Note: 'system' role is not directly supported in chat history the same way, usually passed as instruction.
        const history = messages.slice(0, -1).map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
        })).filter(m => m.role === 'user' || m.role === 'model'); // Filter out system if mixed

        // Gemini history must start with a user message
        while (history.length > 0 && history[0].role === 'model') {
            history.shift();
        }

        const lastMessage = messages[messages.length - 1].content;

        const chat = model.startChat({
            history: history,
            tools: toolsDefinition,
        });

        const result = await chat.sendMessage(lastMessage);
        const response = await result.response;
        const call = response.functionCalls();

        if (call && call.length > 0) {
            // Handle function calls
            const functionResponses = [];

            for (const c of call) {
                const functionName = c.name;
                const functionArgs = c.args as any;
                let functionResult;

                try {
                    switch (functionName) {
                        case "search_products":
                            functionResult = await searchProducts(functionArgs.query, functionArgs.category);
                            break;
                        case "check_stock_levels":
                            functionResult = await checkStock(functionArgs.productId, functionArgs.productName);
                            break;
                        case "create_service_request":
                            functionResult = await createServiceRequest(userId, functionArgs);
                            break;
                        case "create_complaint_ticket":
                            functionResult = await createComplaint(userId, functionArgs);
                            break;
                        case "get_active_promotions":
                            functionResult = await getPromotions();
                            break;
                        default:
                            functionResult = { error: "Unknown tool" };
                    }
                } catch (e: any) {
                    functionResult = { error: e.message };
                }

                functionResponses.push({
                    functionResponse: {
                        name: functionName,
                        response: functionResult
                    }
                });
            }

            // Send tool results back to the model
            const finalResult = await chat.sendMessage(functionResponses);
            return finalResult.response.text();
        }

        return response.text();

    } catch (error: any) {
        console.error("Chatbot Error:", error);
        console.error("Chatbot Error Details:", JSON.stringify(error, Object.getOwnPropertyNames(error)));
        return "I'm sorry, I'm having trouble connecting to the system right now.";
    }
}

// --- Helper Functions ---

export async function searchProducts(query: string, category?: string) {
    const filter: any = {
        $or: [
            { name: { $regex: query, $options: 'i' } },
            { description: { $regex: query, $options: 'i' } },
            { sku: { $regex: query, $options: 'i' } }
        ]
    };
    if (category) filter.category = { $regex: category, $options: 'i' };

    const products = await Product.find(filter).limit(5).select('name sku price inStock stock image');
    console.log(`Searching for "${query}" found ${products.length} products.`);
    return products;
}

export async function checkStock(productId?: string, productName?: string) {
    let product;
    if (productId) {
        product = await Product.findById(productId);
    } else if (productName) {
        product = await Product.findOne({ name: { $regex: productName, $options: 'i' } });
    }

    if (!product) return { error: "Product not found" };
    return {
        name: product.name,
        inStock: product.inStock,
        stock: product.stock
    };
}

export async function createServiceRequest(userId: string, args: any) {
    if (!userId) return { error: "User must be logged in to create requests" };
    const request = new ServiceRequest({
        user: userId,
        machine: args.machine,
        issue: args.issue,
        preferredTime: args.preferredTime ? new Date(args.preferredTime) : undefined
    });
    await request.save();
    return { success: true, requestId: request._id, status: 'pending' };
}

export async function createComplaint(userId: string, args: any) {
    if (!userId) return { error: "User must be logged in to submit complaints" };
    const complaint = new Complaint({
        user: userId,
        ticketId: 'TKT-' + Date.now().toString().slice(-6),
        subject: args.subject,
        description: args.description
    });
    await complaint.save();
    return { success: true, ticketId: complaint.ticketId };
}

export async function getPromotions() {
    const today = new Date();
    return await Promotion.find({
        active: true,
        expiryDate: { $gt: today },
        startDate: { $lte: today }
    });
}
