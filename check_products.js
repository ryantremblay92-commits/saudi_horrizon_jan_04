import { connectDB } from './server/config/database.js';
import Product from './server/models/Product.js';

async function checkProducts() {
    try {
        await connectDB();
        const count = await Product.countDocuments();
        console.log('Products in database:', count);

        if (count > 0) {
            const sample = await Product.findOne().select('name category sku price inStock');
            console.log('Sample product:', JSON.stringify(sample, null, 2));

            // Check for filters category
            const filters = await Product.find({ category: /filter/i }).limit(3);
            console.log('Filter products found:', filters.length);
            if (filters.length > 0) {
                console.log('Filter samples:', filters.map(p => ({ name: p.name, category: p.category })));
            }
        } else {
            console.log('No products found. Need to seed database.');
        }
    } catch (error) {
        console.error('Error:', error);
    } finally {
        process.exit(0);
    }
}

checkProducts();
