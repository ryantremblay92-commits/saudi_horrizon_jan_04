import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Droplet, Layers, Cog, Wrench, Award, Globe, Users, TrendingUp, FlaskConical, Settings, Download, Search, Package, Truck, ShieldCheck, Clock } from 'lucide-react';
import { getCategories, Category } from '@/api/categories';
import { getProducts, Product } from '@/api/products';
import { getNews, NewsItem } from '@/api/news';
import { ProductCard } from '@/components/ProductCard';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { QuickInquiryDialog } from '@/components/QuickInquiryDialog';
import { LazyImage } from '@/components/LazyImage';
import { BrandsMarquee } from '@/components/BrandsMarquee';
import { addToCart, getCart } from '@/api/cart';
import { useToast } from '@/hooks/useToast';

// Category icons mapping - matches API category names (proper case)
const categoryIcons: Record<string, React.ReactNode> = {
  'Engine Parts': <Zap className="w-10 h-10" />,
  'Hydraulic Systems': <Cog className="w-10 h-10" />,
  'Electrical Components': <Zap className="w-10 h-10" />,
  'Undercarriage': <Layers className="w-10 h-10" />,
  'Transmission': <Cog className="w-10 h-10" />,
  'Attachments': <Wrench className="w-10 h-10" />,
  'Filters': <Layers className="w-10 h-10" />,
  'Turbochargers': <Settings className="w-10 h-10" />,
  'Radiators & Oil Coolers': <Droplet className="w-10 h-10" />,
  'Pumps': <Cog className="w-10 h-10" />,
  'Cylinders': <Cog className="w-10 h-10" />,
  'Gears': <Cog className="w-10 h-10" />,
  'Axle Parts': <Wrench className="w-10 h-10" />,
};

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [inquiryDialog, setInquiryDialog] = useState({
    open: false,
    productName: '',
    productId: '',
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoriesRes, productsRes, newsRes] = await Promise.all([
          getCategories(),
          getProducts(),
          getNews(),
        ]);

        setCategories(categoriesRes.categories);
        setProducts(productsRes.products);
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

  // Get top 8 categories by product count from API
  const topCategories = useMemo(() => {
    return categories
      .map(cat => ({
        name: cat.name,
        count: cat.productCount || 0,
        icon: categoryIcons[cat.name] || <Cog className="w-10 h-10" />,
      }))
      .filter(cat => cat.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [categories]);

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
    setCartCount(cartCount + 1);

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

  const [cartCount, setCartCount] = useState(getCart().length);

  const whyChooseUs = [
    { icon: FlaskConical, title: "OEM & Genuine", desc: "Original equipment manufacturer parts" },
    { icon: Settings, title: "Fast & Reliable Delivery", desc: "Same-day shipping for in-stock items" },
    { icon: Download, title: "Heavy-Duty Reliability", desc: "Built to withstand tough conditions" },
    { icon: Search, title: "Technical Support", desc: "24/7 expert assistance" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center py-16 lg:py-24 px-4 overflow-hidden">
        {/* Animated Background Image with Parallax */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1920&q=80)',
            y,
          }}
        />
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-gray-900/80" />
        {/* Animated Orange Accent Glow */}
        <motion.div
          className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-yellow-500/10 to-transparent"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-500/40 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + i * 12}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
        {/* Animated Geometric Shapes */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute border border-yellow-500/20 rounded-lg"
            style={{
              width: 60 + i * 30,
              height: 60 + i * 30,
              right: 5 + i * 8,
              top: 20 + i * 15,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Animated Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 px-4 py-1 text-sm">
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ●
                  </motion.span>
                  <span className="ml-2">Premium Heavy Equipment Parts Supplier</span>
                </Badge>
              </motion.div>

              {/* Main Heading with Gradient Text */}
              <motion.h1
                className="text-3xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                SAUDI HORIZON CO.
                <span className="block text-gradient-primary text-xl lg:text-3xl mt-2">شركة الأفق السعودية</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                className="text-lg lg:text-xl text-gray-300 font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
              >
                All Heavy Equipment Spare Parts
              </motion.p>

              {/* Description */}
              <motion.p
                className="text-base lg:text-lg text-gray-400"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
              >
                Sale of Heavy Equipment Spare Parts<br className="hidden sm:block" />
                Engine Parts | Turbocharger Parts | Electrical Parts | Hydraulic Parts
              </motion.p>

              {/* Animated Stats Row */}
              <motion.div
                className="flex flex-wrap gap-6 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
              >
                {[
                  { icon: Award, value: '15+', label: 'Years' },
                  { icon: Users, value: '1000+', label: 'Customers' },
                  { icon: Package, value: '720+', label: 'Parts' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-white">{stat.value}</div>
                      <div className="text-xs text-gray-400">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    size="lg"
                    onClick={() => navigate('/contact')}
                    className="bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/30"
                  >
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ShieldCheck className="w-5 h-5 mr-2" />
                    </motion.span>
                    Request a Quote
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => navigate('/products')}
                    className="border-primary text-primary hover:bg-primary/10"
                  >
                    Browse Parts
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                className="flex flex-wrap items-center gap-4 pt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85 }}
              >
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Truck className="w-4 h-4 text-primary" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span>OEM Quality</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Right Side - Animated Card */}
            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Main Card with Glass Effect */}
              <motion.div
                className="relative bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-2xl"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)' }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Card Header */}
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl flex items-center justify-center"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Package className="w-8 h-8 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Quick Order</h3>
                    <p className="text-gray-400 text-sm">Find your part fast</p>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: 'In Stock', value: '500+', color: 'text-green-400' },
                    { label: 'Brands', value: '5+', color: 'text-primary' },
                    { label: 'Orders Today', value: '50+', color: 'text-blue-400' },
                    { label: 'Rating', value: '4.9★', color: 'text-yellow-400' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      className="bg-gray-900/50 rounded-lg p-4 text-center"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className={`text-2xl font-bold ${item.color}`}>{item.value}</div>
                      <div className="text-xs text-gray-400 mt-1">{item.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Search Box */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <input
                    type="text"
                    placeholder="Search part number..."
                    className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                  <Button
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90"
                  >
                    <Search className="w-4 h-4" />
                  </Button>
                </motion.div>

                {/* Animated Corner Accent */}
                <motion.div
                  className="absolute -bottom-1 -right-1 w-24 h-24 bg-gradient-to-tl from-primary/20 to-transparent rounded-bl-2xl"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              {/* Floating Elements Around Card */}
              <motion.div
                className="absolute -top-4 -right-4 w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Cog className="w-6 h-6 text-primary" />
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <Zap className="w-5 h-5 text-primary" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-8 h-12 border-2 border-gray-500 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-2 h-2 bg-primary rounded-full"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      <BrandsMarquee />

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">Why Choose Saudi Horizon</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-gray-700 rounded-xl p-6 shadow-lg border border-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-gray-600 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-white">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">Our Product Categories</h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              We specialize in providing high-quality spare parts for all major heavy equipment brands
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topCategories.map((category, index) => (
              <motion.div
                key={category.name}
                className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 cursor-pointer hover:border-primary/50 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => navigate('/products')}
              >
                <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center mb-4 text-primary">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2 text-white">{category.name}</h3>
                <p className="text-gray-400 text-sm">{category.count} products available</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <Badge className="mb-2 bg-primary/20 text-primary border-primary/30">New Arrivals</Badge>
              <h2 className="text-3xl font-bold text-white">Featured Spare Parts</h2>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate('/products')}
              className="text-primary hover:bg-primary/10"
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

      {/* Stats Section */}
      <section className="py-16 px-4 bg-primary text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Award, value: "15+", label: "Years Experience" },
              { icon: Users, value: "1000+", label: "Happy Customers" },
              { icon: Globe, value: "5+", label: "Major Brands" },
              { icon: TrendingUp, value: "720+", label: "Parts Available" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <stat.icon className="w-10 h-10 mx-auto mb-4 opacity-80" />
                <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <Badge className="mb-2 bg-primary/20 text-primary border-primary/30">Updates</Badge>
              <h2 className="text-3xl font-bold text-white">Latest News</h2>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate('/news')}
              className="text-primary hover:bg-primary/10"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.slice(0, 2).map((item) => (
              <Card
                key={item._id}
                className="overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-primary/30 bg-gray-800"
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
                    <Badge variant="outline" className="border-primary/30 text-primary">{item.category}</Badge>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors text-white">{item.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-gray-300">
                    {item.excerpt}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gray-800">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Get Started</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Transform Your Project?</h2>
            <p className="text-lg text-gray-300">
              Contact our sales team for personalized assistance and competitive quotes
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button
              size="lg"
              onClick={() => navigate('/contact')}
              className="bg-primary hover:bg-primary/90 text-white font-bold"
            >
              Contact Sales
            </Button>
            <WhatsAppButton
              message="Hi, I would like to know more about your products and services"
              className="w-full sm:w-auto"
            />
          </motion.div>
        </div>
      </section>

      <QuickInquiryDialog
        open={inquiryDialog.open}
        onOpenChange={(open) => setInquiryDialog({ ...inquiryDialog, open })}
        productName={inquiryDialog.productName}
        productId={inquiryDialog.productId}
      />
    </div>
  );
};
