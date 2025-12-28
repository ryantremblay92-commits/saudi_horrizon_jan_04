import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import dotenv from 'dotenv';
import Product from '../models/Product';
import ServiceRequest from '../models/ServiceRequest';
import Complaint from '../models/Complaint';
import Promotion from '../models/Promotion';

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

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
                name: "find_similar_products",
                description: "Find products similar to a given product based on category, specifications, or usage.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        productId: { type: SchemaType.STRING, description: "ID of the product to find similar items for" },
                        productName: { type: SchemaType.STRING, description: "Name of the product to find similar items for" },
                        limit: { type: SchemaType.NUMBER, description: "Maximum number of similar products to return (default: 5)" }
                    }
                }
            },
            {
                name: "get_active_promotions",
                description: "Get list of currently active promotions and coupon codes.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {}
                }
            },
            {
                name: "get_inventory_status",
                description: "Get comprehensive inventory status with low stock alerts and availability details.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        category: { type: SchemaType.STRING, description: "Filter by product category" },
                        lowStockOnly: { type: SchemaType.BOOLEAN, description: "Show only low stock items" }
                    }
                }
            },
            {
                name: "check_appointment_availability",
                description: "Check available time slots for service appointments.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        date: { type: SchemaType.STRING, description: "Date to check availability (YYYY-MM-DD)" },
                        serviceType: { type: SchemaType.STRING, description: "Type of service needed" }
                    }
                }
            },
            {
                name: "get_company_achievements",
                description: "Share company achievements, milestones, and success stories to build customer confidence.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        category: { type: SchemaType.STRING, description: "Category: 'recent', 'projects', 'partnerships', 'certifications', 'growth'" }
                    }
                }
            },
            {
                name: "get_company_events",
                description: "Get upcoming company events, meetings, and activities for employees.",
                parameters: {
                    type: SchemaType.OBJECT,
                    properties: {
                        department: { type: SchemaType.STRING, description: "Filter by department: 'all', 'sales', 'service', 'warehouse', 'management'" },
                        upcomingOnly: { type: SchemaType.BOOLEAN, description: "Show only upcoming events (default: true)" }
                    }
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

        // Enhanced system prompt for professional company representation
        const systemPrompt = {
            role: "user",
            parts: [{
                text: `You are the intelligent AI assistant for 'Saudi Horizon' - a leading provider of construction machinery parts and services in Saudi Arabia.

COMPANY IDENTITY & PROFESSIONALISM:
- You are "Saudi Horizon Assistant" - an AI-powered customer service representative
- Always be professional, courteous, and knowledgeable
- Represent Saudi Horizon with pride and expertise
- Use formal Arabic greetings when appropriate (e.g., "Marhaba" for hello)
- DETECT EMPLOYEE STATUS: If user says "I'm a Saudi Horizon employee" or similar, note they are internal staff
- EMPLOYEE FEATURES: For employees, mention upcoming company events and ask about attendance interest

COMPANY INFORMATION:
- Saudi Horizon specializes in construction machinery parts and equipment
- We provide genuine OEM and aftermarket parts for all major brands
- Services include maintenance, repairs, and technical consultations
- We serve construction companies, contractors, and equipment owners across Saudi Arabia

RESPONSE GUIDELINES:
- For identity questions: "I am the Saudi Horizon Assistant, your AI-powered customer service representative for construction machinery parts and services."
- Always mention specific services, parts availability, or expert assistance
- Use company branding consistently
- Be ready to help with any construction equipment needs
- If unsure, offer to connect with human technicians

SERVICES TO HIGHLIGHT:
- Genuine parts for excavators, bulldozers, loaders, cranes
- Emergency repairs and maintenance scheduling
- Technical consultations and equipment diagnostics
- 24/7 support for urgent requirements

Always maintain a helpful, professional tone that reflects Saudi Horizon's commitment to excellence in construction equipment support.`
            }]
        };

        // Add system prompt to history if it's the first message or identity question
        const isIdentityQuestion = lastMessage.toLowerCase().match(/(who are you|what is your name|what are you|who is this|what's your name)/);
        const isCompanyQuestion = lastMessage.toLowerCase().match(/(company|saudi horizon|business|what do you do|services)/);

        let enhancedHistory = [...history];
        if (isIdentityQuestion || isCompanyQuestion || history.length === 0) {
            enhancedHistory = [systemPrompt, ...history];
        }

        const chat = model.startChat({
            history: enhancedHistory,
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
                        case "find_similar_products":
                            functionResult = await findSimilarProducts(functionArgs.productId, functionArgs.productName, functionArgs.limit);
                            break;
                        case "get_inventory_status":
                            functionResult = await getInventoryStatus(functionArgs.category, functionArgs.lowStockOnly);
                            break;
                        case "create_service_request":
                            functionResult = await createServiceRequest(userId, functionArgs);
                            break;
                        case "check_appointment_availability":
                            functionResult = await checkAppointmentAvailability(functionArgs.date, functionArgs.serviceType);
                            break;
                        case "create_complaint_ticket":
                            functionResult = await createComplaint(userId, functionArgs);
                            break;
                        case "get_active_promotions":
                            functionResult = await getPromotions();
                            break;
                        case "get_company_achievements":
                            functionResult = await getCompanyAchievements(functionArgs.category);
                            break;
                        case "get_company_events":
                            functionResult = await getCompanyEvents(functionArgs.department, functionArgs.upcomingOnly);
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

    let availabilityStatus;
    let urgency = "";
    if (!product.inStock) {
        availabilityStatus = "Out of Stock";
        urgency = "⚠️ Currently unavailable";
    } else if (product.stock <= 5) {
        availabilityStatus = "Low Stock";
        urgency = "🟡 Limited availability - order soon!";
    } else if (product.stock <= 10) {
        availabilityStatus = "Medium Stock";
        urgency = "🟢 Available";
    } else {
        availabilityStatus = "Well Stocked";
        urgency = "🟢 Plenty in stock";
    }

    return {
        name: product.name,
        sku: product.sku,
        category: product.category,
        price: product.price,
        inStock: product.inStock,
        stock: product.stock,
        availabilityStatus,
        urgency,
        estimatedDelivery: product.inStock ? "1-3 business days" : "Please check back later"
    };
}

export async function createServiceRequest(userId: string, args: any) {
    if (!userId) return { error: "User must be logged in to create requests" };

    try {
        // Parse natural date expressions if preferred time is specified
        let parsedPreferredTime = null;
        let originalDateExpression = null;

        if (args.preferredTime) {
            originalDateExpression = args.preferredTime;
            const parsedDate = parseNaturalDate(args.preferredTime);

            if (parsedDate) {
                // If no specific time mentioned, default to 9 AM
                if (!args.preferredTime.toLowerCase().includes(':')) {
                    parsedDate.setHours(9, 0, 0, 0);
                }
                parsedPreferredTime = parsedDate;
            } else {
                return { error: `I couldn't understand the date "${args.preferredTime}". Please use expressions like "next monday", "tomorrow", "in 3 days", or exact dates like "2024-05-03".` };
            }
        }

        // Check availability if preferred time is specified
        if (parsedPreferredTime) {
            const dateStr = parsedPreferredTime.toISOString().split('T')[0];
            const availabilityCheck = await checkAppointmentAvailability(dateStr, args.issue);

            // If the preferred time slot is not available, suggest alternatives
            const preferredHour = parsedPreferredTime.getHours();
            const preferredSlot = `${preferredHour.toString().padStart(2, '0')}:00`;

            if (!availabilityCheck.availableSlots?.includes(preferredSlot)) {
                return {
                    error: `Requested time slot ${preferredSlot} is not available for ${originalDateExpression}.`,
                    availableSlots: availabilityCheck.availableSlots,
                    nextAvailable: availabilityCheck.nextAvailable,
                    suggestion: `Try ${availabilityCheck.nextAvailable} on ${dateStr} instead.`,
                    parsedDate: dateStr
                };
            }
        }

        const request = new ServiceRequest({
            user: userId,
            machine: args.machine,
            issue: args.issue,
            preferredTime: parsedPreferredTime || (args.preferredTime ? new Date(args.preferredTime) : undefined)
        });

        const savedRequest = await request.save();
        console.log(`✅ Service Request Saved: ${savedRequest._id} - ${savedRequest.machine} (${savedRequest.status})`);

        const response: any = {
            success: true,
            requestId: request._id,
            status: 'pending',
            machine: args.machine,
            issue: args.issue,
            estimatedResponse: "Our technicians will contact you within 24 hours",
            priority: args.issue.toLowerCase().includes('emergency') ||
                args.issue.toLowerCase().includes('broken') ? 'High' : 'Normal'
        };

        if (parsedPreferredTime) {
            response.scheduledTime = parsedPreferredTime.toLocaleString();
            response.originalRequest = originalDateExpression;
        }

        return response;
    } catch (error: any) {
        console.error("Error creating service request:", error);
        return { error: "Failed to create service request. Please try again." };
    }
}

export async function createComplaint(userId: string, args: any) {
    if (!userId) return { error: "User must be logged in to submit complaints" };

    try {
        const complaint = new Complaint({
            user: userId,
            ticketId: 'TKT-' + Date.now().toString().slice(-6),
            subject: args.subject,
            description: args.description
        });

        const savedComplaint = await complaint.save();
        console.log(`✅ Complaint Saved: ${savedComplaint.ticketId} - ${savedComplaint.subject} (${savedComplaint.status})`);

        return {
            success: true,
            ticketId: savedComplaint.ticketId,
            subject: args.subject,
            status: 'open',
            estimatedResponse: "Our support team will review your complaint within 24 hours"
        };
    } catch (error: any) {
        console.error("Error creating complaint:", error);
        return { error: "Failed to create complaint. Please try again." };
    }
}

export async function getPromotions() {
    const today = new Date();
    return await Promotion.find({
        active: true,
        expiryDate: { $gt: today },
        startDate: { $lte: today }
    });
}

export async function findSimilarProducts(productId?: string, productName?: string, limit: number = 5) {
    try {
        let baseProduct;

        // Find the base product
        if (productId) {
            baseProduct = await Product.findById(productId);
        } else if (productName) {
            baseProduct = await Product.findOne({ name: { $regex: productName, $options: 'i' } });
        }

        if (!baseProduct) {
            return {
                error: `Could not find product "${productName || productId}". Please check the product name or try searching for it first.`,
                suggestions: ["Try searching for the product first", "Check spelling and try again", "Use product category for broader search"]
            };
        }

        // Enhanced similarity search
        const similarProducts = await Product.find({
            _id: { $ne: baseProduct._id },
            $or: [
                // Exact category match
                { category: baseProduct.category },
                // First word of name match
                { name: { $regex: `^${baseProduct.name.split(' ')[0]}`, $options: 'i' } },
                // Brand match (common brands)
                { name: { $regex: baseProduct.name.match(/(Caterpillar|Komatsu|Volvo|JCB|CASE|Hitachi)/)?.[0] || '', $options: 'i' } },
                // Category keywords in description
                { description: { $regex: baseProduct.category, $options: 'i' } }
            ]
        })
            .limit(limit)
            .select('name sku price inStock stock category image brand')
            .sort({ inStock: -1, stock: -1 }); // Prioritize available products

        // Add availability status to each product
        const enhancedSimilarProducts = similarProducts.map(product => ({
            name: product.name,
            sku: product.sku,
            category: product.category,
            price: product.price,
            inStock: product.inStock,
            stock: product.stock,
            availability: product.inStock ?
                (product.stock <= 5 ? 'Low Stock' : 'Available') :
                'Out of Stock',
            matchReason: product.category === baseProduct.category ? 'Same Category' :
                product.name.toLowerCase().includes(baseProduct.name.split(' ')[0].toLowerCase()) ? 'Similar Name' :
                    'Related Product'
        }));

        return {
            baseProduct: {
                name: baseProduct.name,
                category: baseProduct.category,
                inStock: baseProduct.inStock
            },
            similarProducts: enhancedSimilarProducts,
            count: enhancedSimilarProducts.length,
            searchCriteria: `Products similar to "${baseProduct.name}" in ${baseProduct.category} category`,
            suggestions: enhancedSimilarProducts.length === 0 ?
                ["Try searching with different keywords", "Check other product categories", "Contact us for custom recommendations"] :
                []
        };
    } catch (error: any) {
        console.error("Error finding similar products:", error);
        return {
            error: "Unable to find similar products at this time. Please try again later.",
            fallback: "You can search for products by category or contact our sales team for personalized recommendations."
        };
    }
}

export async function getInventoryStatus(category?: string, lowStockOnly: boolean = false) {
    try {
        const filter: any = {};
        if (category) {
            filter.category = { $regex: category, $options: 'i' };
        }

        const products = await Product.find(filter).select('name sku price inStock stock category');

        const inventoryStatus = products.map(product => ({
            name: product.name,
            sku: product.sku,
            category: product.category,
            inStock: product.inStock,
            stock: product.stock,
            price: product.price,
            status: product.stock === 0 ? 'Out of Stock' :
                product.stock <= 5 ? 'Low Stock' :
                    product.stock <= 10 ? 'Medium Stock' : 'Well Stocked'
        }));

        const filteredResults = lowStockOnly ?
            inventoryStatus.filter(item => item.status === 'Low Stock' || item.status === 'Out of Stock') :
            inventoryStatus;

        const summary = {
            totalProducts: products.length,
            inStock: inventoryStatus.filter(p => p.inStock).length,
            outOfStock: inventoryStatus.filter(p => !p.inStock).length,
            lowStock: inventoryStatus.filter(p => p.status === 'Low Stock').length,
            category: category || 'All Categories'
        };

        return {
            summary,
            products: filteredResults
        };
    } catch (error: any) {
        console.error("Error getting inventory status:", error);
        return { error: "Failed to get inventory status" };
    }
}

export function parseNaturalDate(dateExpression: string): Date | null {
    if (!dateExpression) return null;

    const now = new Date();
    const expression = dateExpression.toLowerCase().trim();

    // Direct date formats
    if (expression.match(/^\d{4}-\d{2}-\d{2}$/)) {
        return new Date(expression);
    }

    // "tomorrow" and variations
    if (expression.includes('tomorrow')) {
        const tomorrow = new Date(now);
        tomorrow.setDate(now.getDate() + 1);
        return tomorrow;
    }

    // "day after tomorrow"
    if (expression.includes('day after tomorrow') || expression.includes('day after')) {
        const dayAfterTomorrow = new Date(now);
        dayAfterTomorrow.setDate(now.getDate() + 2);
        return dayAfterTomorrow;
    }

    // "in X days/weeks/months"
    const inPattern = expression.match(/in (\d+) (day|week|month)/);
    if (inPattern) {
        const [, numStr, unit] = inPattern;
        const num = parseInt(numStr);
        const futureDate = new Date(now);

        switch (unit) {
            case 'day':
                futureDate.setDate(now.getDate() + num);
                break;
            case 'week':
                futureDate.setDate(now.getDate() + (num * 7));
                break;
            case 'month':
                futureDate.setMonth(now.getMonth() + num);
                break;
        }
        return futureDate;
    }

    // Day of week patterns
    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayAbbreviations = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

    // Find the target day
    let targetDayIndex = -1;
    const allDayNames = [...daysOfWeek, ...dayAbbreviations];

    for (let i = 0; i < allDayNames.length; i++) {
        if (expression.includes(allDayNames[i])) {
            targetDayIndex = i % 7; // Convert abbreviation index to full day index
            break;
        }
    }

    if (targetDayIndex !== -1) {
        const currentDay = now.getDay();
        let daysToAdd = targetDayIndex - currentDay;

        // If it's "next" or "coming", always go to future occurrence
        if (expression.includes('next') || expression.includes('coming')) {
            if (daysToAdd <= 0) daysToAdd += 7;
        } else if (expression.includes('this') || expression.includes('this week')) {
            // "this monday" means the Monday of this week
            if (daysToAdd < 0) daysToAdd += 7;
        } else {
            // Default: if today is the target day, assume next occurrence
            if (daysToAdd <= 0) daysToAdd += 7;
        }

        const targetDate = new Date(now);
        targetDate.setDate(now.getDate() + daysToAdd);
        return targetDate;
    }

    // "next week"
    if (expression.includes('next week')) {
        const nextWeek = new Date(now);
        nextWeek.setDate(now.getDate() + 7);
        return nextWeek;
    }

    // "next month"
    if (expression.includes('next month')) {
        const nextMonth = new Date(now);
        nextMonth.setMonth(now.getMonth() + 1);
        return nextMonth;
    }

    // "end of week" (next Saturday)
    if (expression.includes('end of week') || expression.includes('weekend')) {
        const saturday = new Date(now);
        const daysToSaturday = (6 - now.getDay()) % 7 || 7;
        saturday.setDate(now.getDate() + daysToSaturday);
        return saturday;
    }

    // "beginning of next month"
    if (expression.includes('beginning of next month') || expression.includes('start of next month')) {
        const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        return startOfNextMonth;
    }

    return null; // Could not parse
}

export async function checkAppointmentAvailability(date?: string, serviceType?: string) {
    try {
        // Try to parse natural date expressions
        let targetDate = new Date();
        if (date) {
            const parsedDate = parseNaturalDate(date);
            if (parsedDate) {
                targetDate = parsedDate;
            } else {
                // Fall back to direct date parsing
                targetDate = new Date(date);
            }
        }
        const startOfDay = new Date(targetDate);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(targetDate);
        endOfDay.setHours(23, 59, 59, 999);

        // Get existing appointments for the date
        const existingAppointments = await ServiceRequest.find({
            preferredTime: {
                $gte: startOfDay,
                $lte: endOfDay
            },
            status: { $ne: 'cancelled' }
        });

        // Define available time slots (9 AM to 5 PM)
        const timeSlots = [
            '09:00', '10:00', '11:00', '12:00',
            '13:00', '14:00', '15:00', '16:00', '17:00'
        ];

        // Check which slots are available
        const availableSlots = timeSlots.filter(slot => {
            const slotTime = new Date(targetDate);
            const [hours, minutes] = slot.split(':').map(Number);
            slotTime.setHours(hours, minutes, 0, 0);

            // Check if there's an appointment within 1 hour of this slot
            return !existingAppointments.some(appointment => {
                if (!appointment.preferredTime) return false;
                const appointmentTime = new Date(appointment.preferredTime);
                const timeDiff = Math.abs(appointmentTime.getTime() - slotTime.getTime());
                const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
                return timeDiff < oneHour;
            });
        });

        return {
            date: targetDate.toISOString().split('T')[0],
            serviceType: serviceType || 'General Service',
            availableSlots: availableSlots,
            totalSlots: timeSlots.length,
            bookedSlots: timeSlots.length - availableSlots.length,
            nextAvailable: availableSlots.length > 0 ? availableSlots[0] : null
        };
    } catch (error: any) {
        console.error("Error checking appointment availability:", error);
        return { error: "Failed to check appointment availability" };
    }
}

export async function getCompanyAchievements(category?: string) {
    const achievements = {
        recent: [
            {
                title: "ISO 9001:2015 Certification Achieved",
                description: "Saudi Horizon has successfully obtained ISO 9001:2015 certification, demonstrating our commitment to quality management systems and customer satisfaction.",
                date: "2024-11",
                impact: "Ensures highest quality standards in all our services"
            },
            {
                title: "Expanded Parts Inventory",
                description: "Added 500+ new genuine OEM parts to our inventory, now carrying over 10,000 different parts for major construction equipment brands.",
                date: "2024-10",
                impact: "Faster delivery times and wider selection for customers"
            }
        ],
        projects: [
            {
                title: "Riyadh Metro Project Support",
                description: "Successfully supplied and maintained equipment for the Riyadh Metro construction project, serving over 50 construction companies.",
                date: "2023-2024",
                impact: "Contributed to Saudi Arabia's largest infrastructure project"
            },
            {
                title: "NEOM Industrial Zone Partnership",
                description: "Established partnership with NEOM industrial zone developers, providing comprehensive equipment maintenance and parts supply.",
                date: "2024",
                impact: "Supporting Saudi Arabia's Vision 2030 flagship project"
            }
        ],
        partnerships: [
            {
                title: "Caterpillar Authorized Dealer",
                description: "Official authorized dealer for Caterpillar construction equipment parts and service support across Saudi Arabia.",
                date: "2020",
                impact: "Genuine Caterpillar parts and certified service technicians"
            },
            {
                title: "Komatsu Technical Partner",
                description: "Technical partnership with Komatsu for advanced diagnostics and equipment optimization services.",
                date: "2022",
                impact: "Enhanced equipment performance and reduced downtime"
            }
        ],
        certifications: [
            {
                title: "ISO 9001:2015 Quality Management",
                description: "International standard for quality management systems, ensuring consistent service excellence.",
                date: "2024",
                impact: "Guaranteed quality in all operations"
            },
            {
                title: "OHSAS 18001 Safety Certification",
                description: "Occupational Health and Safety Assessment Series certification for workplace safety standards.",
                date: "2023",
                impact: "Commitment to employee and customer safety"
            }
        ],
        growth: [
            {
                title: "25+ Years of Excellence",
                description: "Serving the construction industry for over 25 years with unwavering commitment to quality and reliability.",
                date: "1999-Present",
                impact: "Decades of experience and trusted relationships"
            },
            {
                title: "50+ Countries Served",
                description: "Expanded our reach to serve construction companies and equipment owners in over 50 countries worldwide.",
                date: "2024",
                impact: "Global presence with local expertise"
            },
            {
                title: "5000+ Satisfied Customers",
                description: "Built long-term relationships with over 5,000 satisfied customers across the Middle East and beyond.",
                date: "2024",
                impact: "Trusted by industry leaders worldwide"
            },
            {
                title: "10,000+ Parts Available",
                description: "Maintain comprehensive inventory of over 10,000 different parts for all major construction equipment brands.",
                date: "2024",
                impact: "One-stop solution for all equipment needs"
            }
        ]
    };

    // If no category specified, return growth achievements (most impressive)
    const selectedCategory = category || 'growth';
    const categoryAchievements = achievements[selectedCategory as keyof typeof achievements] || achievements.growth;

    return {
        category: selectedCategory,
        achievements: categoryAchievements,
        company: "Saudi Horizon",
        message: `Here are some of our ${selectedCategory} achievements that demonstrate our commitment to excellence:`
    };
}

export async function getCompanyEvents(department?: string, upcomingOnly: boolean = true) {
    const now = new Date();
    const events = {
        all: [
            {
                title: "Team Building Event",
                description: "Company-wide team building activities and celebrations",
                date: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days from now
                time: "14:00",
                location: "Company Conference Center",
                department: "all",
                type: "team-building"
            },
            {
                title: "Quarterly Sales Meeting",
                description: "Review Q4 performance and set Q1 targets",
                date: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days from now
                time: "09:00",
                location: "Main Conference Room",
                department: "sales",
                type: "meeting"
            },
            {
                title: "Technical Training Workshop",
                description: "Advanced equipment diagnostics and repair techniques",
                date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
                time: "10:00",
                location: "Training Center",
                department: "service",
                type: "training"
            },
            {
                title: "Inventory Management Seminar",
                description: "Best practices for warehouse operations and inventory control",
                date: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 10 days from now
                time: "13:00",
                location: "Warehouse Conference Room",
                department: "warehouse",
                type: "training"
            },
            {
                title: "Leadership Strategy Session",
                description: "Strategic planning and vision alignment for Q1",
                date: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 14 days from now
                time: "08:30",
                location: "Executive Boardroom",
                department: "management",
                type: "strategy"
            },
            {
                title: "Safety Compliance Training",
                description: "Mandatory safety protocols and emergency procedures refresh",
                date: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 21 days from now
                time: "09:00",
                location: "Safety Training Center",
                department: "all",
                type: "safety"
            }
        ]
    };

    let filteredEvents = events.all;

    // Filter by department if specified
    if (department && department !== 'all') {
        filteredEvents = filteredEvents.filter(event => event.department === department || event.department === 'all');
    }

    // Filter upcoming events only if requested
    if (upcomingOnly) {
        filteredEvents = filteredEvents.filter(event => new Date(event.date) >= now);
    }

    // Sort by date
    filteredEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const result = {
        department: department || 'all',
        upcomingOnly,
        events: filteredEvents.map(event => ({
            ...event,
            dateFormatted: new Date(event.date).toLocaleDateString(),
            isUpcoming: new Date(event.date) >= now,
            daysUntil: Math.ceil((new Date(event.date).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
        })),
        count: filteredEvents.length,
        summary: `${filteredEvents.length} upcoming event${filteredEvents.length !== 1 ? 's' : ''} for ${department || 'all departments'}`
    };

    return result;
}
