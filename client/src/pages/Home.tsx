import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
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
import { LazyImage } from '@/components/LazyImage';
import { HeroScene } from '@/components/3d/HeroScene';
import { BrandsMarquee } from '@/components/BrandsMarquee';
import { addToCart } from '@/api/cart';
import { useToast } from '@/hooks/useToast';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 blur-3xl" />
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="space-y-6" variants={itemVariants}>
              <motion.h1
                className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                variants={itemVariants}
              >
                Construction Machinery Hub
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground"
                variants={itemVariants}
              >
                Your trusted B2B marketplace for premium spare parts and construction equipment
              </motion.p>
              <motion.div
                className="flex gap-4"
                variants={itemVariants}
              >
                <Button
                  size="lg"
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
              </motion.div>
            </motion.div>
            <motion.div
              className="relative h-96 overflow-hidden"
              variants={itemVariants}
            >
              <HeroScene />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <BrandsMarquee />

      {/* Featured Categories */}
      <motion.section
        className="py-16 px-4"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-3xl font-bold mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Featured Categories
          </motion.h2>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, staggerChildren: 0.1 }}
          >
            {categories.map((category, index) => (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card
                  className="cursor-pointer transition-all duration-300 hover:shadow-lg group"
                  onClick={() => navigate(`/products?category=${category._id}`)}
                >
                  <CardContent className="p-6 text-center space-y-3">
                    <div className="flex justify-center text-primary group-hover:text-accent transition-colors">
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
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Products */}
      <section className="py-16 px-4">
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
      <motion.section
        className="py-16 px-4 bg-gradient-to-r from-primary to-accent text-primary-foreground"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, staggerChildren: 0.2 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
            >
              <Award className="w-12 h-12 mx-auto mb-4 animate-bounce-in" />
              <motion.h3
                className="text-3xl font-bold"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                25+
              </motion.h3>
              <p className="text-primary-foreground/80">Years in Business</p>
            </motion.div>
            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, type: "spring", bounce: 0.4 }}
            >
              <Users className="w-12 h-12 mx-auto mb-4 animate-bounce-in" />
              <motion.h3
                className="text-3xl font-bold"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                5000+
              </motion.h3>
              <p className="text-primary-foreground/80">Happy Customers</p>
            </motion.div>
            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", bounce: 0.4 }}
            >
              <Globe className="w-12 h-12 mx-auto mb-4 animate-bounce-in" />
              <motion.h3
                className="text-3xl font-bold"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                50+
              </motion.h3>
              <p className="text-primary-foreground/80">Countries Served</p>
            </motion.div>
            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, type: "spring", bounce: 0.4 }}
            >
              <TrendingUp className="w-12 h-12 mx-auto mb-4 animate-bounce-in" />
              <motion.h3
                className="text-3xl font-bold"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                10K+
              </motion.h3>
              <p className="text-primary-foreground/80">Products Available</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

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
                  <LazyImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full hover:scale-110 transition-transform duration-300"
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
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground">
            Contact our sales team for personalized assistance and competitive quotes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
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
