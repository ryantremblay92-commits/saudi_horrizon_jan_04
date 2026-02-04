const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Read env file manually
const envPath = path.join(__dirname, '.env');
const envConfig = {};
fs.readFileSync(envPath, 'utf-8').split('\n').forEach(line => {
    const parts = line.split('=');
    const key = parts[0]?.trim();
    const value = parts.slice(1).join('=').trim();
    if (key && value) envConfig[key] = value;
});

// Use DATABASE_URL from server/.env or MONGODB_URI from root/.env
const mongoUri = envConfig.DATABASE_URL || envConfig.MONGODB_URI || process.env.MONGODB_URI;

// Product Schema (inline to avoid import issues)
const productSchema = new mongoose.Schema({
    _id: { type: String, required: true },
    name: { type: String, required: true },
    sku: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    subcategory: String,
    price: { type: Number, required: true, default: 0 },
    image: String,
    description: String,
    specs: { type: mongoose.Schema.Types.Mixed },
    compatibility: [String],
    inStock: { type: Boolean, default: true },
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    oemCode: String
}, {
    timestamps: true,
    _id: false
});

const Product = mongoose.model('Product', productSchema);

async function seed() {
    try {
        await mongoose.connect(mongoUri);
        console.log('✓ Connected to MongoDB');

        // Clear ALL existing products first (removes mock products)
        const deleted = await Product.deleteMany({});
        console.log(`✓ Cleared ${deleted.deletedCount} existing products (including mock data)`);

        // Read products.json
        const jsonPath = path.join(__dirname, '..', 'products.json');
        const rawData = fs.readFileSync(jsonPath, 'utf-8');
        const products = JSON.parse(rawData);

        // Transform products to match schema
        const validProducts = products.map(p => ({
            _id: p._id,
            name: p.name,
            sku: p.sku,
            brand: p.brand,
            category: p.category,
            subcategory: p.subcategory || '',
            price: p.price || 0,
            image: p.image || '',
            description: p.description || '',
            specs: p.specs || {},
            compatibility: p.compatibility || [],
            inStock: p.inStock !== false,
            stock: p.stock || 0,
            rating: p.rating || 0,
            reviews: p.reviews || 0,
            oemCode: p.oemCode || ''
        }));

        await Product.insertMany(validProducts);
        console.log(`✓ Successfully seeded ${validProducts.length} products from Excel file`);

        // Print category summary
        const categories = {};
        validProducts.forEach(p => {
            categories[p.category] = (categories[p.category] || 0) + 1;
        });
        console.log('\nProducts by category:');
        Object.entries(categories).forEach(([cat, count]) => console.log(`  ${cat}: ${count}`));

        await mongoose.disconnect();
        console.log('\n✓ Disconnected from MongoDB');
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

seed();
