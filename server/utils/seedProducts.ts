import fs from 'fs';
import path from 'path';
import Product from '../models/Product';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedProducts = async () => {
    try {
        const count = await Product.countDocuments();
        if (count > 0) {
            console.log('Products already seeded. Skipping.');
            return;
        }

        const jsonPath = path.resolve(__dirname, '../../products.json');
        if (!fs.existsSync(jsonPath)) {
            console.error('products.json not found at:', jsonPath);
            return;
        }

        const rawData = fs.readFileSync(jsonPath, 'utf-8');
        const products = JSON.parse(rawData);

        // Filter or transform if necessary
        // Ensure ids are strings as per schema
        const validProducts = products.map((p: any) => ({
            ...p,
            _id: p._id ? String(p._id) : undefined // Ensure ID format
        })).filter((p: any) => p._id);

        await Product.insertMany(validProducts);
        console.log(`Successfully seeded ${validProducts.length} products.`);
    } catch (error) {
        console.error('Error seeding products:', error);
    }
};

export default seedProducts;
