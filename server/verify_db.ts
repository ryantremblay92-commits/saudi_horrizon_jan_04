import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { searchProducts, checkStock } from './services/chatbotService';

dotenv.config();

async function checkDatabaseAccess() {
    console.log("Checking Database Access...");

    if (!process.env.DATABASE_URL) {
        console.error("ERROR: DATABASE_URL not found in environment.");
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Connected to MongoDB successfully.");

        // Test 1: Search Products
        console.log("\nTesting searchProducts('radiator')...");
        const products = await searchProducts('radiator');
        console.log(`Result: Found ${products.length} products.`);
        if (products.length > 0) {
            console.log("Sample:", products[0].name);
        }

        // Test 2: Check Stock (if products found)
        if (products.length > 0) {
            const pid = products[0]._id as string;
            console.log(`\nTesting checkStock for ID: ${pid}...`);
            const stock = await checkStock(pid);
            console.log("Stock Result:", stock);
        } else {
            console.log("Skipping checkStock test as no products found.");
        }

        console.log("\nDatabase access verification complete.");
        process.exit(0);

    } catch (error) {
        console.error("Verification Failed:", error);
        process.exit(1);
    }
}

checkDatabaseAccess();
