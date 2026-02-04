const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Read the Excel file
const excelPath = 'C:/Users/vv/Desktop/products.xlsx';
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// Convert to JSON using header row
const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

// Get headers from first row
const headers = data[0];
console.log('Headers:', headers);

// Find column indexes
const brandIdx = headers.findIndex(h => h && h.includes('المجموعة'));
const partNumIdx = headers.findIndex(h => h && h.includes('الصنف') && h.includes('رقم'));
const partNameIdx = headers.findIndex(h => h && h.includes('اسم') && h.includes('الصنف'));
const unitIdx = headers.findIndex(h => h && h.includes('الوحدة'));

console.log('Column indexes:', { brandIdx, partNumIdx, partNameIdx, unitIdx });

// Map the products to the expected server format
const products = data.slice(1).filter(row => row[partNumIdx] && row[partNameIdx]);

const mappedProducts = products.map((row, index) => {
    const brand = (row[brandIdx] || '').toString().trim();
    const partNumber = (row[partNumIdx] || '').toString().trim();
    const partName = (row[partNameIdx] || '').toString().trim();
    const unit = (row[unitIdx] || 'PCS').toString().trim();

    // Determine category based on part name keywords
    let category = 'Spare Parts';
    const lowerName = partName.toLowerCase();

    if (lowerName.includes('engine') || lowerName.includes('cylinder head') ||
        lowerName.includes('piston') || lowerName.includes('valve') ||
        lowerName.includes('bearing') || lowerName.includes('liner') ||
        lowerName.includes('gasket') || lowerName.includes('seal')) {
        category = 'Engine Parts';
    } else if (lowerName.includes('turbo')) {
        category = 'Turbocharger Parts';
    } else if (lowerName.includes('filter') || lowerName.includes('pump') ||
        lowerName.includes('alternator') || lowerName.includes('starter') ||
        lowerName.includes('sensor') || lowerName.includes('switch') ||
        lowerName.includes('wire') || lowerName.includes('cable') ||
        lowerName.includes('solenoid') || lowerName.includes('relay')) {
        category = 'Electrical (ELC) Parts';
    } else if (lowerName.includes('transmission') || lowerName.includes('gear') ||
        lowerName.includes('diff') || lowerName.includes('axle') ||
        lowerName.includes('brake') || lowerName.includes('clutch')) {
        category = 'Transmission Parts';
    } else if (lowerName.includes('hose') || lowerName.includes('radiator') ||
        lowerName.includes('cooler') || lowerName.includes('water pump') ||
        lowerName.includes('thermostat')) {
        category = 'Cooling System Parts';
    } else if (lowerName.includes('bucket') || lowerName.includes('pin') ||
        lowerName.includes('bush') || lowerName.includes('arm') ||
        lowerName.includes('ram') || lowerName.includes('cylinder') ||
        lowerName.includes('hydraulic') || lowerName.includes('piston')) {
        category = 'Hydraulic Parts';
    }

    // Generate a reasonable price (placeholder)
    const price = Math.floor(Math.random() * 500) + 50;

    // Category-based image URLs for different part types
    const categoryImages = {
        'Engine Parts': 'https://images.unsplash.com/photo-1486262715619-01b8c2297602?w=400&h=400&fit=crop',
        'Turbocharger Parts': 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&h=400&fit=crop',
        'Electrical (ELC) Parts': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop',
        'Transmission Parts': 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&h=400&fit=crop',
        'Axle Parts': 'https://images.unsplash.com/photo-1503376763036-066120622c74?w=400&h=400&fit=crop',
        'Cooling System Parts': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=400&fit=crop',
        'Hydraulic Parts': 'https://images.unsplash.com/photo-1535058362489-1001f22d8c5b?w=400&h=400&fit=crop',
    };

    const image = categoryImages[category] || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=400&fit=crop';

    return {
        _id: `${brand}_${index + 1}`,
        name: partName,
        sku: partNumber,
        brand: brand || 'Generic',
        category: category,
        subcategory: '',
        price: price,
        image: image,
        description: `High quality ${brand} ${partName.toLowerCase()} for heavy equipment.`,
        specs: {
            partNumber: partNumber,
            brand: brand,
            unit: unit,
        },
        compatibility: [],
        inStock: true,
        stock: Math.floor(Math.random() * 100) + 10,
        rating: 4 + Math.random(),
        reviews: Math.floor(Math.random() * 50),
        oemCode: partNumber,
    };
});

console.log(`Mapped ${mappedProducts.length} products from Excel file`);

// Save to products.json (server format)
const productsJsonPath = path.join(__dirname, 'products.json');
fs.writeFileSync(productsJsonPath, JSON.stringify(mappedProducts, null, 2));
console.log(`Products saved to ${productsJsonPath}`);

// Print sample products
console.log('\nSample products:');
console.log(JSON.stringify(mappedProducts.slice(0, 3), null, 2));

console.log('\nTo import these products to the database, run the seed script on the server.');
