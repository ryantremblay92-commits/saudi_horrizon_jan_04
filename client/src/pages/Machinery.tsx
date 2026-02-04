import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Grid3x3, List } from 'lucide-react';
import { getMachinery, Machinery } from '@/api/machinery';
import { MachineryCard } from '@/components/MachineryCard';
import { FilterSidebar, FilterState } from '@/components/FilterSidebar';
import { useToast } from '@/hooks/useToast';

export const MachineryPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [machinery, setMachinery] = useState<Machinery[]>([]);
  const [filteredMachinery, setFilteredMachinery] = useState<Machinery[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    priceRange: [0, 100000],
    search: '',
  });

  useEffect(() => {
    const loadMachinery = async () => {
      try {
        const res = await getMachinery();
        setMachinery(res.machinery);
        setFilteredMachinery(res.machinery);
      } catch (error) {
        console.error('Error loading machinery:', error);
        toast({
          title: 'Error',
          description: 'Failed to load machinery',
          variant: 'destructive',
        });
      }
    };

    loadMachinery();
  }, [toast]);

  useEffect(() => {
    let filtered = [...machinery];

    if (filters.brands.length > 0) {
      filtered = filtered.filter((m) => filters.brands.includes(m.brand));
    }

    filtered = filtered.filter(
      (m) => m.price >= filters.priceRange[0] && m.price <= filters.priceRange[1]
    );

    if (filters.search) {
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          m.model.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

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

    setFilteredMachinery(filtered);
  }, [filters, sortBy, machinery]);

  const handleQuickInquiry = (item: Machinery) => {
    const message = encodeURIComponent(
      `Hi, I am interested in the ${item.name} (${item.model}). Please provide more details.`
    );
    window.open(`https://wa.me/971501234567?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/')}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Machinery</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar
              onFilterChange={setFilters}
              brands={['CAT', 'Komatsu', 'Volvo', 'Hitachi', 'JCB']}
              categories={['Excavator', 'Backhoe Loader', 'Bulldozer', 'Wheel Loader']}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="mb-8 space-y-4">
              <h1 className="text-3xl font-bold text-white">Construction Machinery</h1>
              <p className="text-gray-300">
                Showing {filteredMachinery.length} of {machinery.length} items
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
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Top Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Machinery Grid */}
            {filteredMachinery.length > 0 ? (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                {filteredMachinery.map((item, index) => (
                  <MachineryCard
                    key={item._id}
                    machinery={item}
                    onQuickInquiry={handleQuickInquiry}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-gray-300">No machinery found matching your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setFilters({ brands: [], priceRange: [0, 100000], search: '' })}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
