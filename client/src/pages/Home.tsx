import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, Zap, Droplet, Layers, Cog, Wrench, TrendingUp, Award, Globe, Users } from 'lucide-react';
import { getCategories, Category } from '@/api/categories';
import { getProducts, Product } from '@/api/products';
import { getMachinery, Machinery } from '@/api/machinery';
import { getNews, NewsItem } from '@/api/news';
import { ProductCard } from '@/components/ProductCard';
import { MachineryCard } from '@/components/MachineryCard';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { QuickInquiryDialog } from '@/components/QuickInquiryDialog';
import { addToCart } from '@/api/cart';
import { useToast } from '@/hooks/useToast';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [machinery, setMachinery] = useState<Machinery[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [inquiryDialog, setInquiryDialog] = useState({
    open: false,
    productName: '',
    productId: '',
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoriesRes, productsRes, machineryRes, newsRes] = await Promise.all([
          getCategories(),
          getProducts(),
          getMachinery(),
          getNews(),
        ]);

        setCategories(categoriesRes.categories);
        setProducts(productsRes.products);
        setMachinery(machineryRes.machinery);
        setNews(newsRes.news);
      } catch (error) {
        console.error('Error loading home data:', error);
        toast({
          title: 'Error',
          description: 'Failed to load data',
          variant: 'destructive',
        });
      }
    };

    loadData();
  }, [toast]);

  const handleAddToCart = (product: Product) => {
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
      description: `${product.name} has been added to your cart`,
    });
  };

  const handleQuickInquiry = (product: Product) => {
    setInquiryDialog({
      open: true,
      productName: product.name,
      productId: product._id,
    });
  };

  const handleMachineryInquiry = (machinery: Machinery) => {
    const message = encodeURIComponent(
      `Hi, I am interested in the ${machinery.name} (${machinery.model}). Please provide more details.`
    );
    window.open(`https://wa.me/971501234567?text=${message}`, '_blank');
  };

  const categoryIcons: Record<string, React.ReactNode> = {
    'Engine Parts': <Zap className="w-8 h-8" />,
    'Hydraulic Systems': <Droplet className="w-8 h-8" />,
    'Electrical Components': <Zap className="w-8 h-8" />,
    'Undercarriage': <Layers className="w-8 h-8" />,
    'Transmission': <Cog className="w-8 h-8" />,
    'Attachments': <Wrench className="w-8 h-8" />,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 blur-3xl" />
        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Construction Machinery Hub
              </h1>
              <p className="text-xl text-slate-600">
                Your trusted B2B marketplace for premium spare parts and construction equipment
              </p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => navigate('/products')}
                >
                  Browse Spare Parts
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/machinery')}
                >
                  Explore Machinery
                </Button>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
                alt="Construction Equipment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Featured Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Card
                key={category._id}
                className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 group"
                onClick={() => navigate(`/products?category=${category._id}`)}
              >
                <CardContent className="p-6 text-center space-y-3">
                  <div className="flex justify-center text-blue-600 group-hover:text-purple-600 transition-colors">
                    {categoryIcons[category.name] || <Wrench className="w-8 h-8" />}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{category.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {category.productCount} products
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-white/50 backdrop-blur">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Featured Spare Parts</h2>
            <Button
              variant="ghost"
              onClick={() => navigate('/products')}
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={handleAddToCart}
                onQuickInquiry={handleQuickInquiry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Machinery */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Featured Machinery</h2>
            <Button
              variant="ghost"
              onClick={() => navigate('/machinery')}
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {machinery.slice(0, 4).map((item) => (
              <MachineryCard
                key={item._id}
                machinery={item}
                onQuickInquiry={handleMachineryInquiry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-3xl font-bold">25+</h3>
              <p className="text-blue-100">Years in Business</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-3xl font-bold">5000+</h3>
              <p className="text-blue-100">Happy Customers</p>
            </div>
            <div className="text-center">
              <Globe className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-3xl font-bold">50+</h3>
              <p className="text-blue-100">Countries Served</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-3xl font-bold">10K+</h3>
              <p className="text-blue-100">Products Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Latest News</h2>
            <Button
              variant="ghost"
              onClick={() => navigate('/news')}
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.slice(0, 2).map((item) => (
              <Card
                key={item._id}
                className="overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg"
                onClick={() => navigate(`/news/${item._id}`)}
              >
                <div className="h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{item.category}</Badge>
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                  </div>
                  <CardTitle className="line-clamp-2">{item.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {item.excerpt}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-white/50 backdrop-blur">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="text-lg text-slate-600">
            Contact our sales team for personalized assistance and competitive quotes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => navigate('/contact')}
            >
              Contact Sales
            </Button>
            <WhatsAppButton
              message="Hi, I would like to know more about your products and services"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </section>

      {/* Quick Inquiry Dialog */}
      <QuickInquiryDialog
        open={inquiryDialog.open}
        onOpenChange={(open) =>
          setInquiryDialog({ ...inquiryDialog, open })
        }
        productName={inquiryDialog.productName}
        productId={inquiryDialog.productId}
      />
    </div>
  );
};