import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  Filter,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  Eye,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';
import { getAdminStats } from '@/api/admin';
import type { AdminStats } from '@/api/admin';

interface AnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  averageOrderValue: number;
  revenueGrowth: number;
  orderGrowth: number;
  customerGrowth: number;
  topProducts: Array<{
    id: string;
    name: string;
    sales: number;
    revenue: number;
    growth: number;
  }>;
  revenueByMonth: Array<{
    month: string;
    revenue: number;
    orders: number;
  }>;
  orderStatus: Array<{
    status: string;
    count: number;
    percentage: number;
  }>;
  customerSegments: Array<{
    segment: string;
    count: number;
    revenue: number;
  }>;
}

export function AdminAnalytics() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState('30d');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    loadAnalytics();
  }, [dateRange, refreshKey]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const stats = await getAdminStats();
      
      // Process the data for analytics
      const processedData: AnalyticsData = {
        totalRevenue: stats.totalRevenue || 0,
        totalOrders: stats.totalOrders || 0,
        totalCustomers: stats.totalUsers || 0,
        averageOrderValue: stats.totalOrders > 0 ? (stats.totalRevenue || 0) / stats.totalOrders : 0,
        revenueGrowth: 12.5, // Mock growth data
        orderGrowth: 8.3,
        customerGrowth: 15.2,
        topProducts: [
          {
            id: '1',
            name: 'Hydraulic Pump',
            sales: 245,
            revenue: 24500,
            growth: 23.5
          },
          {
            id: '2',
            name: 'Engine Filter',
            sales: 189,
            revenue: 9450,
            growth: 18.2
          },
          {
            id: '3',
            name: 'Gear Assembly',
            sales: 156,
            revenue: 31200,
            growth: -5.1
          },
          {
            id: '4',
            name: 'Bearing Set',
            sales: 134,
            revenue: 6700,
            growth: 12.8
          },
          {
            id: '5',
            name: 'Drive Belt',
            sales: 98,
            revenue: 2940,
            growth: 7.4
          }
        ],
        revenueByMonth: stats.monthlyRevenue || [
          { month: 'Jan', revenue: 15420, orders: 23 },
          { month: 'Feb', revenue: 18750, orders: 31 },
          { month: 'Mar', revenue: 22100, orders: 35 },
          { month: 'Apr', revenue: 19850, orders: 29 },
          { month: 'May', revenue: 25300, orders: 42 },
          { month: 'Jun', revenue: 28750, orders: 48 }
        ],
        orderStatus: [
          { status: 'Delivered', count: 156, percentage: 65.3 },
          { status: 'Shipped', count: 45, percentage: 18.8 },
          { status: 'Processing', count: 23, percentage: 9.6 },
          { status: 'Pending', count: 15, percentage: 6.3 }
        ],
        customerSegments: [
          { segment: 'Enterprise', count: 45, revenue: 125000 },
          { segment: 'SMB', count: 128, revenue: 89500 },
          { segment: 'Individual', count: 267, revenue: 34200 }
        ]
      };
      
      setAnalytics(processedData);
    } catch (err: any) {
      console.error('Failed to load analytics:', err);
      setError(err.response?.data?.message || 'Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatPercentage = (num: number) => {
    return `${num > 0 ? '+' : ''}${num.toFixed(1)}%`;
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <ArrowUp className="w-4 h-4 text-green-500" />;
    if (growth < 0) return <ArrowDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-gray-500" />;
  };

  const exportReport = () => {
    // Create a comprehensive analytics report
    const report = {
      generatedAt: new Date().toISOString(),
      dateRange,
      summary: analytics,
      topProducts: analytics?.topProducts,
      monthlyRevenue: analytics?.revenueByMonth,
      orderStatusBreakdown: analytics?.orderStatus,
      customerSegments: analytics?.customerSegments
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-4 animate-pulse"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2 mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse"></div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-64">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4 animate-pulse"></div>
                <div className="space-y-2">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <BarChart3 className="w-6 h-6 text-red-600 mr-2" />
              <h3 className="text-lg font-semibold text-red-800">Error Loading Analytics</h3>
            </div>
            <p className="text-red-700 mb-4">{error}</p>
            <button
              onClick={loadAnalytics}
              className="bg-red-100 text-red-800 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-gray-600 mt-1">Comprehensive insights and performance metrics</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <button
                onClick={() => setRefreshKey(prev => prev + 1)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </button>
              <button
                onClick={exportReport}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              {getGrowthIcon(analytics?.revenueGrowth || 0)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(analytics?.totalRevenue || 0)}
              </p>
              <p className={`text-sm ${analytics?.revenueGrowth && analytics.revenueGrowth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercentage(analytics?.revenueGrowth || 0)} vs last period
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-green-600" />
              </div>
              {getGrowthIcon(analytics?.orderGrowth || 0)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatNumber(analytics?.totalOrders || 0)}
              </p>
              <p className={`text-sm ${analytics?.orderGrowth && analytics.orderGrowth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercentage(analytics?.orderGrowth || 0)} vs last period
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              {getGrowthIcon(analytics?.customerGrowth || 0)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatNumber(analytics?.totalCustomers || 0)}
              </p>
              <p className={`text-sm ${analytics?.customerGrowth && analytics.customerGrowth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercentage(analytics?.customerGrowth || 0)} vs last period
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(analytics?.averageOrderValue || 0)}
              </p>
              <p className="text-sm text-gray-600">
                Per order average
              </p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Monthly Revenue Trend</h3>
                </div>
                <select className="text-sm border border-gray-300 rounded px-2 py-1">
                  <option>Last 6 months</option>
                  <option>Last 12 months</option>
                </select>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {analytics?.revenueByMonth.map((month, index) => {
                  const maxRevenue = Math.max(...analytics.revenueByMonth.map(m => m.revenue));
                  const percentage = (month.revenue / maxRevenue) * 100;
                  
                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">{month.month}</span>
                        <div className="text-right">
                          <span className="text-sm font-semibold text-gray-900">
                            {formatCurrency(month.revenue)}
                          </span>
                          <span className="text-xs text-gray-500 ml-2">
                            ({month.orders} orders)
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Package className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  View all
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {analytics?.topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between py-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">
                          #{index + 1} {product.name}
                        </span>
                        {getGrowthIcon(product.growth)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {formatNumber(product.sales)} sales • {formatCurrency(product.revenue)} revenue
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900">
                        {formatPercentage(product.growth)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Status Distribution */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <PieChart className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-900">Order Status</h3>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {analytics?.orderStatus.map((status, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        status.status === 'Delivered' ? 'bg-green-500' :
                        status.status === 'Shipped' ? 'bg-blue-500' :
                        status.status === 'Processing' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}></div>
                      <span className="text-sm font-medium text-gray-700">{status.status}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900">
                        {formatNumber(status.count)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {status.percentage.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Customer Segments */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-900">Customer Segments</h3>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {analytics?.customerSegments.map((segment, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{segment.segment}</span>
                      <span className="text-sm text-gray-500">
                        {formatNumber(segment.count)} customers
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-gray-900">
                      {formatCurrency(segment.revenue)} revenue
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          segment.segment === 'Enterprise' ? 'bg-indigo-500' :
                          segment.segment === 'SMB' ? 'bg-blue-500' :
                          'bg-green-500'
                        }`}
                        style={{
                          width: `${(segment.revenue / Math.max(...analytics.customerSegments.map(s => s.revenue))) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Performance Indicators */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Indicators</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {((analytics?.orderStatus.find(s => s.status === 'Delivered')?.percentage || 0)).toFixed(1)}%
              </div>
              <p className="text-sm text-gray-600">Order Completion Rate</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {Math.round((analytics?.totalRevenue || 0) / (analytics?.totalCustomers || 1))}
              </div>
              <p className="text-sm text-gray-600">Customer Lifetime Value</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {(analytics?.averageOrderValue || 0) > 0 ? '4.8' : '0.0'}
              </div>
              <p className="text-sm text-gray-600">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}