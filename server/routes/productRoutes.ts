import express from 'express';
import { Request, Response } from 'express';
import Product from '../models/Product';

const router = express.Router();

// Get a product by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Get similar products based on category, excluding the current product
router.get('/:id/similar', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const currentProduct = await Product.findById(id);

    if (!currentProduct) {
      return res.status(404).json({ error: 'Current product not found' });
    }

    const similarProducts = await Product.find({
      category: currentProduct.category,
      _id: { $ne: id }, // Exclude the current product
    }).limit(4); // Limit to 4 similar products

    res.json(similarProducts);
  } catch (error) {
    console.error('Error fetching similar products:', error);
    res.status(500).json({ error: 'Failed to fetch similar products' });
  }
});

// Get all products with optional filters
router.get('/', async (req: Request, res: Response) => {
  try {
    console.log('🔍 [DEBUG] Server: Processing products request', {
      query: req.query,
      timestamp: new Date().toISOString()
    });

    const { category, brand, priceMin, priceMax, search, page = 1, limit = 10 } = req.query;
    let query: any = {};

    if (category) {
      query.category = category;
    }
    if (brand) {
      query.brand = brand;
    }
    if (priceMin || priceMax) {
      query.price = {};
      if (priceMin) query.price.$gte = parseFloat(priceMin as string);
      if (priceMax) query.price.$lte = parseFloat(priceMax as string);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    const products = await Product.find(query)
      .skip(skip)
      .limit(parseInt(limit as string));
    const total = await Product.countDocuments(query);

    console.log('✅ [DEBUG] Server: Successfully fetched products', {
      productsCount: products.length,
      totalCount: total,
      queryUsed: query
    });

    // Add cache control headers to prevent caching issues
    res.set({
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });

    res.json({ products, total });
  } catch (error) {
    console.error('🚫 [DEBUG] Server: Error fetching products', {
      error: error,
      message: (error as any)?.message
    });
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

export default router;
