import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, ShoppingCart } from 'lucide-react';
import { getProductById, getRelatedProducts, Product } from '@/api/products';
import { addToCart } from '@/api/cart';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useToast } from '@/hooks/useToast';
import { ProductCard } from '@/components/ProductCard';
import { QuickInquiryDialog } from '@/components/QuickInquiryDialog';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [inquiryProduct, setInquiryProduct] = useState<Product | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      console.log('🛍️ [DEBUG] ProductDetail: Component mounted', {
        productId: id,
        timestamp: new Date().toISOString()
      });

      if (!id) {
        console.error('🚫 [DEBUG] ProductDetail: No product ID provided');
        return;
      }

      try {
        console.log('🔍 [DEBUG] ProductDetail: Fetching product by ID:', id);
        const res = await getProductById(id);
        console.log('✅ [DEBUG] ProductDetail: Product fetch successful', {
          productId: res._id,
          productName: res.name,
          price: res.price,
          hasImages: !!res.images?.length
        });
        setProduct(res);

        console.log('🔗 [DEBUG] ProductDetail: Fetching related products');
        const related = await getRelatedProducts(id);
        console.log('✅ [DEBUG] ProductDetail: Related products fetch successful', {
          relatedCount: related.length,
          relatedProducts: related.map(p => ({ id: p._id, name: p.name }))
        });
        setRelatedProducts(related);
      } catch (error) {
        console.error('🚫 [DEBUG] ProductDetail: Error loading product', {
          productId: id,
          error: error,
          message: (error as any)?.message,
          stack: (error as any)?.stack
        });
        toast({
          title: 'Error',
          description: 'Failed to load product details',
          variant: 'destructive',
        });
      }
    };

    loadProduct();
  }, [id, toast]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      sku: product.sku,
      type: 'product',
    });

    toast({
      title: 'Added to Cart',
      description: `${quantity} x ${product.name} added to your cart`,
    });
  };

  const handleAddToCartRelated = (product: Product) => {
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      sku: product.sku,
      type: 'product',
    });

    toast({
      title: 'Added to Cart',
      description: `1 x ${product.name} added to your cart`,
    });
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/')}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/products')}>Spare Parts</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden h-96">
              <img
                src={product.image || '/placeholder-image.png'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnail gallery if multiple images exist */}
            {Array.isArray(product.image) && product.image.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.image.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx
                      ? 'border-primary'
                      : 'border-slate-200 hover:border-slate-300'
                      }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <span className="text-lg font-semibold">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>
                {product.stock > 0 ? (
                  <Badge className={product.stock > 10 ? 'bg-green-500' : 'bg-yellow-500'}>
                    {product.stock > 10 ? 'In Stock' : 'Low Stock'} ({product.stock} available)
                  </Badge>
                ) : (
                  <Badge className="bg-red-500">Out of Stock</Badge>
                )}
              </div>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Pricing */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">
                    ${product.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground">per unit</span>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Quantity</label>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      −
                    </Button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 text-center border rounded px-2 py-1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    className="flex-1"
                    onClick={handleAddToCart}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => navigate('/checkout?type=quote')}
                  >
                    Request Quote
                  </Button>
                </div>

                <WhatsAppButton
                  message={`Hi, I am interested in ${product.name} (SKU: ${product.sku}). Please provide more details.`}
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* Key Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Product Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">SKU</p>
                    <p className="font-semibold">{product.sku}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Brand</p>
                    <p className="font-semibold">{product.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">OEM Code</p>
                    <p className="font-semibold">{product.oemCode || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Category</p>
                    <p className="font-semibold">{product.category}</p>
                  </div>
                  {product.subcategory && (
                    <div>
                      <p className="text-sm text-muted-foreground">Subcategory</p>
                      <p className="font-semibold">{product.subcategory}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Availability</p>
                    <p className="font-semibold">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="compatibility">Compatibility</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>

            <TabsContent value="specs" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  {product.specs && Object.keys(product.specs).length > 0 ? (
                    <div className="space-y-4">
                      {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-2 border-b last:border-0">
                          <span className="font-medium text-muted-foreground capitalize">{key}</span>
                          <span className="font-semibold">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No specifications available for this product.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="compatibility" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <p className="font-semibold mb-4">Compatible with:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.compatibility.map((model) => (
                        <Badge key={model} variant="outline">
                          {model}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="details" className="mt-6">
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Warranty</h3>
                    <p className="text-muted-foreground">24 months manufacturer warranty</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Shipping</h3>
                    <p className="text-muted-foreground">Free shipping on orders over $500</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Return Policy</h3>
                    <p className="text-muted-foreground">30-day money-back guarantee</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct._id}
                  product={relatedProduct}
                  onAddToCart={handleAddToCartRelated}
                  onQuickInquiry={setInquiryProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <QuickInquiryDialog
        open={!!inquiryProduct}
        onOpenChange={(open) => !open && setInquiryProduct(null)}
        productName={inquiryProduct?.name || ''}
        productId={inquiryProduct?._id || ''}
      />
    </div>
  );
};
