import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Award, Globe, Users, TrendingUp, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  const navigate = useNavigate();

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
              <BreadcrumbPage>About Us</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Hero Section */}
        <div className="mb-12 space-y-6">
          <h1 className="text-4xl font-bold">About Saudi Horizon</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Leading B2B marketplace for construction machinery spare parts and equipment,
            serving thousands of customers across 50+ countries.
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Our Story</h2>
            <p className="text-slate-600">
              Founded in 1999, Saudi Horizon has been a trusted partner for construction
              companies, equipment dealers, and maintenance contractors worldwide. We
              started with a simple mission: to make quality spare parts and machinery
              accessible to everyone in the construction industry.
            </p>
            <p className="text-slate-600">
              Today, we operate one of the largest online catalogs of construction
              equipment spare parts, with over 10,000 products from leading manufacturers
              like CAT, Komatsu, Volvo, Hitachi, and JCB.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg h-96 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
              alt="Company"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                To provide a seamless, transparent, and reliable B2B marketplace that
                connects construction equipment buyers with quality spare parts and
                machinery, enabling businesses to operate efficiently and profitably.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Our Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-slate-600">
                <strong>Quality:</strong> Only genuine, certified products
              </p>
              <p className="text-slate-600">
                <strong>Reliability:</strong> Consistent service and support
              </p>
              <p className="text-slate-600">
                <strong>Transparency:</strong> Clear pricing and honest communication
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Achievements */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center space-y-3">
                <Award className="w-12 h-12 text-blue-600 mx-auto" />
                <h3 className="font-semibold">25+ Years</h3>
                <p className="text-sm text-slate-600">Industry experience</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center space-y-3">
                <Users className="w-12 h-12 text-blue-600 mx-auto" />
                <h3 className="font-semibold">5000+ Customers</h3>
                <p className="text-sm text-slate-600">Worldwide</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center space-y-3">
                <Globe className="w-12 h-12 text-blue-600 mx-auto" />
                <h3 className="font-semibold">50+ Countries</h3>
                <p className="text-sm text-slate-600">Global reach</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center space-y-3">
                <TrendingUp className="w-12 h-12 text-blue-600 mx-auto" />
                <h3 className="font-semibold">10K+ Products</h3>
                <p className="text-sm text-slate-600">Available</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8">Certifications & Accreditations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['ISO 9001', 'ISO 14001', 'CE Certified', 'RoHS Compliant'].map((cert) => (
              <Card key={cert}>
                <CardContent className="pt-6 text-center">
                  <Badge className="bg-blue-600">{cert}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Saudi Horizon for their
            construction equipment needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-white text-blue-600 hover:bg-slate-100"
              onClick={() => navigate('/products')}
            >
              Browse Products
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate('/contact')}
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};