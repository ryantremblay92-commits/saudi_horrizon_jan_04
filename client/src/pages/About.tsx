import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Award, Globe, Users, TrendingUp, ArrowRight, ShieldCheck, Truck, CreditCard, Handshake } from 'lucide-react';

export const About: React.FC = () => {
  const navigate = useNavigate();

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
              <BreadcrumbPage>About Us</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Hero Section */}
        <div className="mb-12 space-y-6">
          <h1 className="text-4xl font-bold text-white">Saudi Horizon Co.</h1>
          <p className="text-xl text-yellow-500 font-semibold">شركة الأفق السعودية</p>
          <p className="text-xl text-gray-300 max-w-3xl">
            Your trusted partner for all heavy equipment spare parts.
            Specializing in engine, turbocharger, electrical, transmission, and axle parts.
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Our Story</h2>
            <p className="text-gray-300">
              Founded with a vision to serve the heavy equipment industry, Saudi Horizon Co.
              has become a leading supplier of high-quality spare parts for construction machinery.
              We specialize in providing genuine parts for major brands including Caterpillar, JCB,
              Perkins, Cummins, and more.
            </p>
            <p className="text-gray-300">
              Our business focuses on wholesale and B2B sales, offering credit account facilities
              to our valued customers. We understand the critical nature of keeping heavy equipment
              running, which is why we maintain a comprehensive inventory of parts.
            </p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500/20 to-gray-800/50 rounded-lg h-96 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
              alt="Heavy Equipment Parts"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                To provide quality heavy equipment spare parts with excellent service,
                supporting our customers' operations with reliable solutions and competitive pricing.
                We strive to be the preferred choice for construction companies and equipment dealers.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Our Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-gray-300">
                <strong className="text-yellow-500">Quality:</strong> Only genuine and certified products
              </p>
              <p className="text-gray-300">
                <strong className="text-yellow-500">Reliability:</strong> Consistent supply and on-time delivery
              </p>
              <p className="text-gray-300">
                <strong className="text-yellow-500">Trust:</strong> Transparent dealings and honest pricing
              </p>
              <p className="text-gray-300">
                <strong className="text-yellow-500">Customer Focus:</strong> Dedicated support for B2B clients
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Achievements */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6 text-center space-y-3">
                <Award className="w-12 h-12 text-yellow-500 mx-auto" />
                <h3 className="font-semibold text-white">15+ Years</h3>
                <p className="text-sm text-gray-400">Industry experience</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6 text-center space-y-3">
                <Users className="w-12 h-12 text-yellow-500 mx-auto" />
                <h3 className="font-semibold text-white">1000+ Customers</h3>
                <p className="text-sm text-gray-400">Satisfied clients</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6 text-center space-y-3">
                <ShieldCheck className="w-12 h-12 text-yellow-500 mx-auto" />
                <h3 className="font-semibold text-white">5+ Major Brands</h3>
                <p className="text-sm text-gray-400">Authorized dealer network</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6 text-center space-y-3">
                <Truck className="w-12 h-12 text-yellow-500 mx-auto" />
                <h3 className="font-semibold text-white">5000+ Parts</h3>
                <p className="text-sm text-gray-400">In inventory</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Products & Services */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8">Our Products & Services</h2>
          <p className="text-gray-400 mb-6">
            We offer a comprehensive range of heavy equipment spare parts for all major brands.
            Browse our full catalog to find the parts you need.
          </p>
          <Button
            onClick={() => navigate('/products')}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            Browse All Products
          </Button>
        </div>

        {/* Certifications */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8">Our Partners & Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['CATERPILLAR', 'JCB', 'PERKINS', 'CUMMINS', 'KMP'].map((brand) => (
              <Card key={brand} className="bg-gray-800 border-gray-700">
                <CardContent className="pt-6 text-center">
                  <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30">
                    {brand}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 border border-yellow-500/30 rounded-lg p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold text-white">Ready to Get Started?</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Contact us today for competitive wholesale pricing and credit account facilities.
            We serve businesses across Saudi Arabia and the region.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              onClick={() => navigate('/products')}
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold"
            >
              Browse Parts
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/contact')}
              className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-gray-900"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
