// Description: Get all products with filtering
// Endpoint: GET /api/products
// Request: { category?: string, brand?: string, priceMin?: number, priceMax?: number, search?: string }
// Response: { products: Array<Product>, total: number }

export interface Product {
  _id: string;
  name: string;
  sku: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  specs: Record<string, string>;
  compatibility: string[];
  inStock: boolean;
  rating: number;
  reviews: number;
  oemCode: string;
}

export const getProducts = (filters?: {
  category?: string;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<{ products: Product[]; total: number }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockProducts: Product[] = [
        {
          _id: '1',
          name: 'Hydraulic Pump Assembly',
          sku: 'HPA-001',
          brand: 'CAT',
          category: 'Spare Parts',
          subcategory: 'Hydraulic',
          price: 2500,
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          images: [
            'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
            'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          ],
          description: 'High-performance hydraulic pump for CAT excavators',
          specs: {
            'Displacement': '45 cc/rev',
            'Pressure': '350 bar',
            'Weight': '12 kg',
          },
          compatibility: ['CAT 320D', 'CAT 325D', 'CAT 330D'],
          inStock: true,
          rating: 4.5,
          reviews: 24,
          oemCode: 'CAT-HPA-001',
        },
        {
          _id: '2',
          name: 'Engine Air Filter',
          sku: 'EAF-002',
          brand: 'Komatsu',
          category: 'Spare Parts',
          subcategory: 'Engine',
          price: 150,
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          images: [
            'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          ],
          description: 'Premium engine air filter for Komatsu machinery',
          specs: {
            'Type': 'Dry',
            'Diameter': '150mm',
            'Height': '200mm',
          },
          compatibility: ['Komatsu PC200', 'Komatsu PC300'],
          inStock: true,
          rating: 4.8,
          reviews: 45,
          oemCode: 'KOM-EAF-002',
        },
        {
          _id: '3',
          name: 'Transmission Fluid',
          sku: 'TF-003',
          brand: 'Volvo',
          category: 'Spare Parts',
          subcategory: 'Transmission',
          price: 85,
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          images: [
            'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          ],
          description: 'Synthetic transmission fluid for Volvo equipment',
          specs: {
            'Volume': '20L',
            'Viscosity': 'ISO 46',
            'Type': 'Synthetic',
          },
          compatibility: ['Volvo EC200', 'Volvo EC300'],
          inStock: true,
          rating: 4.6,
          reviews: 32,
          oemCode: 'VOL-TF-003',
        },
        {
          _id: '4',
          name: 'Undercarriage Track Link',
          sku: 'UTL-004',
          brand: 'Hitachi',
          category: 'Spare Parts',
          subcategory: 'Undercarriage',
          price: 450,
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          images: [
            'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          ],
          description: 'Durable track link for Hitachi excavators',
          specs: {
            'Pitch': '90mm',
            'Width': '500mm',
            'Material': 'Alloy Steel',
          },
          compatibility: ['Hitachi EX200', 'Hitachi EX300'],
          inStock: true,
          rating: 4.7,
          reviews: 18,
          oemCode: 'HIT-UTL-004',
        },
        {
          _id: '5',
          name: 'Electrical Alternator',
          sku: 'EA-005',
          brand: 'JCB',
          category: 'Spare Parts',
          subcategory: 'Electrical',
          price: 1200,
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          images: [
            'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          ],
          description: 'High-output alternator for JCB machinery',
          specs: {
            'Output': '120A',
            'Voltage': '24V',
            'Weight': '8.5 kg',
          },
          compatibility: ['JCB 3CX', 'JCB 4CX'],
          inStock: true,
          rating: 4.4,
          reviews: 15,
          oemCode: 'JCB-EA-005',
        },
      ];

      resolve({
        products: mockProducts,
        total: mockProducts.length,
      });
    }, 500);
  });
};

export const getProductById = (id: string): Promise<Product> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product: Product = {
        _id: id,
        name: 'Hydraulic Pump Assembly',
        sku: 'HPA-001',
        brand: 'CAT',
        category: 'Spare Parts',
        subcategory: 'Hydraulic',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
        images: [
          'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
          'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
        ],
        description: 'High-performance hydraulic pump for CAT excavators. This premium component is engineered for maximum durability and efficiency in demanding construction environments.',
        specs: {
          'Displacement': '45 cc/rev',
          'Pressure': '350 bar',
          'Weight': '12 kg',
          'Material': 'Cast Iron',
          'Warranty': '24 months',
        },
        compatibility: ['CAT 320D', 'CAT 325D', 'CAT 330D', 'CAT 336D'],
        inStock: true,
        rating: 4.5,
        reviews: 24,
        oemCode: 'CAT-HPA-001',
      };
      resolve(product);
    }, 300);
  });
};