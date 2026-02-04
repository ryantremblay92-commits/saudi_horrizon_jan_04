import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Grid3x3, List, Loader2, SlidersHorizontal } from 'lucide-react';
import { getProducts, Product } from '@/api/products';
import { ProductCard } from '@/components/ProductCard';
import { ProductTableRow } from '@/components/ProductTableRow';
import { FilterSidebar, FilterState } from '@/components/FilterSidebar';
import { QuickInquiryDialog } from '@/components/QuickInquiryDialog';
import { ShimmerGrid } from '@/components/ui/shimmer';
import { addToCart } from '@/api/cart';
import { useToast } from '@/hooks/useToast';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export const Products: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    categories: [],
    priceRange: [0, 5000],
    search: '',
  });
  const [inquiryDialog, setInquiryDialog] = useState({
    open: false,
    productName: '',
    productId: '',
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      console.log('🛍️ [DEBUG] Products: Starting to load products');
      try {
        console.log('🔗 [DEBUG] Products: Making API call to getProducts()');
        const res = await getProducts();
        console.log('✅ [DEBUG] Products: API call successful', {
          totalProducts: res.products?.length || 0,
          totalCount: res.total,
          sampleProducts: res.products?.slice(0, 3)?.map(p => ({ id: p._id, name: p.name, price: p.price })) || []
        });
        setProducts(res.products);
        setFilteredProducts(res.products);
        console.log('🎆 [DEBUG] Products: State updated successfully');
      } catch (error) {
        console.error('🚫 [DEBUG] Products: API call failed', {
          error: error,
          message: (error as any)?.message,
          stack: (error as any)?.stack
        });
        toast({
          title: 'Error',
          description: 'Failed to load products',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [toast]);

  // Apply category filter from navigation state (e.g., from footer category links)
  useEffect(() => {
    const state = location.state as { category?: string } | null;
    if (state?.category) {
      setFilters(prev => ({
        ...prev,
        categories: [state.category]
      }));
      // Clear the state after applying
      navigate('.', { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  useEffect(() => {
    let filtered = [...products];

    // Apply brand filter
    if (filters.brands.length > 0) {
      filtered = filtered.filter((p) => filters.brands.includes(p.brand));
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter((p) => filters.categories.includes(p.category));
    }

    filtered = filtered.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    if (filters.search) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.sku.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.reverse();
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [filters, sortBy, products]);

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

  const handleClearFilters = () => {
    setFilters({
      brands: [],
      categories: [],
      priceRange: [0, 5000],
      search: '',
    });
    setMobileFilterOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/')}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Spare Parts</BreadcrumbPage>
            </BreadcrumbItem>
            {filters.categories.length > 0 && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{filters.categories[0]}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-4">
          <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="w-full">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
                {(filters.brands.length > 0 || filters.categories.length > 0) && (
                  <span className="ml-2 bg-yellow-500 text-gray-900 text-xs px-2 py-0.5 rounded-full">
                    {filters.brands.length + filters.categories.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-gray-800 text-white overflow-y-auto">
              <div className="mt-6">
                <FilterSidebar onFilterChange={setFilters} />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar - Hidden on Mobile */}
          <div className="hidden lg:block lg:w-64 flex-shrink-0">
            <FilterSidebar onFilterChange={setFilters} />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="mb-6 space-y-4">
              <h1 className="text-2xl lg:text-3xl font-bold text-white">Spare Parts</h1>
              <p className="text-gray-300 text-sm lg:text-base">
                Showing {filteredProducts.length} of {products.length} products
              </p>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex gap-2">
                  <ToggleGroup type="single" value={viewMode} onValueChange={(v) => setViewMode(v as 'grid' | 'list')}>
                    <ToggleGroupItem value="grid" aria-label="Grid view">
                      <Grid3x3 className="w-4 h-4" />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="list" aria-label="List view">
                      <List className="w-4 h-4" />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-48 bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700 text-white">
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Top Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active Filters Summary - Mobile */}
            {(filters.brands.length > 0 || filters.categories.length > 0) && (
              <div className="lg:hidden mb-4 flex flex-wrap gap-2">
                {filters.brands.map(brand => (
                  <span key={brand} className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                    {brand}
                    <button onClick={() => setFilters({ ...filters, brands: filters.brands.filter(b => b !== brand) })}>×</button>
                  </span>
                ))}
                {filters.categories.map(cat => (
                  <span key={cat} className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                    {cat}
                    <button onClick={() => setFilters({ ...filters, categories: filters.categories.filter(c => c !== cat) })}>×</button>
                  </span>
                ))}
              </div>
            )}

            {/* Loading State */}
            {isLoading ? (
              <ShimmerGrid count={6} />
            ) : (
              <>
                {/* Products Grid/List */}
                {filteredProducts.length > 0 ? (
                  viewMode === 'grid' ? (
                    <motion.div
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {filteredProducts.map((product, index) => (
                        <ProductCard
                          key={product._id}
                          product={product}
                          onAddToCart={handleAddToCart}
                          onQuickInquiry={handleQuickInquiry}
                          index={index}
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      className="space-y-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {filteredProducts.map((product) => (
                        <ProductTableRow
                          key={product._id}
                          product={product}
                          onAddToCart={handleAddToCart}
                          onQuickInquiry={handleQuickInquiry}
                        />
                      ))}
                    </motion.div>
                  )
                ) : (
                  <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-lg text-gray-300">No products found matching your filters</p>
                    <Button
                      variant="outline"
                      className="mt-4 border-yellow-500 text-yellow-500 hover:bg-yellow-500/10"
                      onClick={handleClearFilters}
                    >
                      Clear Filters
                    </Button>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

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
