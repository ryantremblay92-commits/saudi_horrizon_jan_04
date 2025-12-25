import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, MessageCircle } from 'lucide-react';
import { getMachineryById, Machinery } from '@/api/machinery';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useToast } from '@/hooks/useToast';

export const MachineryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [machinery, setMachinery] = useState<Machinery | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const loadMachinery = async () => {
      if (!id) return;
      try {
        const res = await getMachineryById(id);
        setMachinery(res);
      } catch (error) {
        console.error('Error loading machinery:', error);
        toast({
          title: 'Error',
          description: 'Failed to load machinery details',
          variant: 'destructive',
        });
      }
    };

    loadMachinery();
  }, [id, toast]);

  if (!machinery) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-slate-600">Loading...</p>
      </div>
    );
  }

  const conditionColor = {
    New: 'bg-green-500',
    Used: 'bg-yellow-500',
    Refurbished: 'bg-blue-500',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/')}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/machinery')}>Machinery</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{machinery.name}</BreadcrumbPage>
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
                src={machinery.images[selectedImage]}
                alt={machinery.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {machinery.images.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx
                      ? 'border-blue-600'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${machinery.name} ${idx}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Machinery Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{machinery.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <Badge className={conditionColor[machinery.condition]}>
                  {machinery.condition}
                </Badge>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-semibold">{machinery.rating}</span>
                  <span className="text-sm text-muted-foreground">({machinery.reviews} reviews)</span>
                </div>
              </div>
              <p className="text-slate-600">{machinery.description}</p>
            </div>

            {/* Pricing */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-blue-600">
                    ${machinery.price.toLocaleString()}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">📍 {machinery.location}</p>
                  <p className="text-sm text-muted-foreground">Year: {machinery.year}</p>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => navigate('/checkout?type=quote')}
                  >
                    Request Quote
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                  >
                    Schedule Inspection
                  </Button>
                </div>

                <WhatsAppButton
                  message={`Hi, I am interested in the ${machinery.name} (${machinery.model}). Please provide more details.`}
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* Key Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Machinery Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Model</p>
                    <p className="font-semibold">{machinery.model}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Brand</p>
                    <p className="font-semibold">{machinery.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-semibold">{machinery.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Year</p>
                    <p className="font-semibold">{machinery.year}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>

            <TabsContent value="specs" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {Object.entries(machinery.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b last:border-0">
                        <span className="font-medium text-slate-600">{key}</span>
                        <span className="font-semibold">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="details" className="mt-6">
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Condition & History</h3>
                    <p className="text-slate-600">Well-maintained with full service history available</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Availability</h3>
                    <p className="text-slate-600">In stock and ready for immediate delivery</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Warranty</h3>
                    <p className="text-slate-600">12 months warranty on all machinery</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};