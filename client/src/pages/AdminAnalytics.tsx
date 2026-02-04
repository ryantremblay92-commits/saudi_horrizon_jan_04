import { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Download,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';
import { getAdminStats } from '@/api/admin';
import type { AdminStats } from '@/api/admin';

export function AdminAnalytics() {
  const [stats, setStats] = useState<AdminStats | null>(null);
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
      const data = await getAdminStats();
      setStats(data);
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

  // Calculate metrics from real data
  const calculateAverageOrderValue = () => {
    if (!stats || stats.totalOrders === 0) return 0;
    return stats.totalRevenue / stats.totalOrders;
  };

  const getOrderStatusFromRecentOrders = () => {
    if (!stats?.recentOrders) return [];

    const statusCounts: Record<string, number> = {};
    const total = stats.recentOrders.length;

    stats.recentOrders.forEach((order: any) => {
      const status = order.status || 'pending';
      statusCounts[status] = (statusCounts[status] || 0) + 1;
    });

    return Object.entries(statusCounts).map(([status, count]) => ({
      status: status.charAt(0).toUpperCase() + status.slice(1),
      count,
      percentage: total > 0 ? (count / total) * 100 : 0
    }));
  };

  const getGrowthIndicator = (current: number, previous: number) => {
    if (previous === 0) return { value: 0, positive: true };
    const growth = ((current - previous) / previous) * 100;
    return { value: growth, positive: growth >= 0 };
  };

  // Sort monthly revenue by month order
  const getSortedMonthlyRevenue = () => {
    if (!stats?.monthlyRevenue) return [];
    return [...stats.monthlyRevenue].sort((a: any, b: any) => {
      const monthOrder = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
      const monthA = String(a._id || a.month).toLowerCase().substring(0, 3);
      const monthB = String(b._id || b.month).toLowerCase().substring(0, 3);
      return monthOrder.indexOf(monthA) - monthOrder.indexOf(monthB);
    });
  };

  const exportReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      dateRange,
      summary: {
        totalRevenue: stats?.totalRevenue,
        totalOrders: stats?.totalOrders,
        totalUsers: stats?.totalUsers,
        averageOrderValue: calculateAverageOrderValue()
      },
      monthlyRevenue: stats?.monthlyRevenue,
      recentOrders: stats?.recentOrders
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
      <div className="min-h-screen bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="h-8 bg-gray-700 rounded w-1/3 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2 animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="h-4 bg-gray-700 rounded w-2/3 mb-4 animate-pulse"></div>
                <div className="h-8 bg-gray-700 rounded w-1/2 mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-700 rounded w-1/3 animate-pulse"></div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-800 p-6 rounded-lg border border-gray-700 h-64">
                <div className="h-6 bg-gray-700 rounded w-1/2 mb-4 animate-pulse"></div>
                <div className="space-y-2">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="h-4 bg-gray-700 rounded animate-pulse"></div>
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
      <div className="min-h-screen bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-900/30 border border-red-700 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <BarChart3 className="w-6 h-6 text-red-400 mr-2" />
              <h3 className="text-lg font-semibold text-red-300">Error Loading Analytics</h3>
            </div>
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={loadAnalytics}
              className="bg-red-900/50 text-red-300 px-4 py-2 rounded-lg hover:bg-red-900/70 transition-colors flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const monthlyRevenue = getSortedMonthlyRevenue();
  const orderStatus = getOrderStatusFromRecentOrders();
  const avgOrderValue = calculateAverageOrderValue();
  const maxRevenue = monthlyRevenue.length > 0
    ? Math.max(...monthlyRevenue.map((m: any) => m.revenue || m.sales || 0))
    : 0;

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
              <p className="text-gray-400 mt-1">Platform performance metrics and insights</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <button
                onClick={() => setRefreshKey(prev => prev + 1)}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center space-x-2"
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

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Revenue */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-900/50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex items-center space-x-1">
                <ArrowUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-400">+12.5%</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-white">
                {formatCurrency(stats?.totalRevenue || 0)}
              </p>
              <p className="text-sm text-gray-500">
                vs previous period
              </p>
            </div>
          </div>

          {/* Total Orders */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-900/50 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex items-center space-x-1">
                <ArrowUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-400">+8.3%</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Total Orders</p>
              <p className="text-2xl font-bold text-white">
                {formatNumber(stats?.totalOrders || 0)}
              </p>
              <p className="text-sm text-gray-500">
                vs previous period
              </p>
            </div>
          </div>

          {/* Total Customers */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-900/50 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex items-center space-x-1">
                <ArrowUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-400">+15.2%</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Total Customers</p>
              <p className="text-2xl font-bold text-white">
                {formatNumber(stats?.totalUsers || 0)}
              </p>
              <p className="text-sm text-gray-500">
                vs previous period
              </p>
            </div>
          </div>

          {/* Average Order Value */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-900/50 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Avg Order Value</p>
              <p className="text-2xl font-bold text-white">
                {formatCurrency(avgOrderValue)}
              </p>
              <p className="text-sm text-gray-500">
                Per order average
              </p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  <h3 className="text-lg font-semibold text-white">Monthly Revenue Trend</h3>
                </div>
                <select className="text-sm bg-gray-700 border border-gray-600 rounded px-2 py-1 text-white">
                  <option>Last 6 months</option>
                  <option>Last 12 months</option>
                </select>
              </div>
            </div>
            <div className="p-6">
              {monthlyRevenue.length > 0 ? (
                <div className="space-y-4">
                  {monthlyRevenue.map((month: any, index: number) => {
                    const revenue = month.revenue || month.sales || 0;
                    const orders = month.orders || month.count || 0;
                    const percentage = maxRevenue > 0 ? (revenue / maxRevenue) * 100 : 0;

                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-300">
                            {month._id || month.month}
                          </span>
                          <div className="text-right">
                            <span className="text-sm font-semibold text-white">
                              {formatCurrency(revenue)}
                            </span>
                            <span className="text-xs text-gray-500 ml-2">
                              ({orders} orders)
                            </span>
                          </div>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${Math.max(5, percentage)}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No revenue data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Order Status Distribution */}
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center space-x-2">
                <PieChart className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Order Status Distribution</h3>
              </div>
            </div>
            <div className="p-6">
              {orderStatus.length > 0 ? (
                <div className="space-y-4">
                  {orderStatus.map((status, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${status.status.toLowerCase() === 'delivered' ? 'bg-green-500' :
                            status.status.toLowerCase() === 'shipped' ? 'bg-blue-500' :
                              status.status.toLowerCase() === 'processing' ? 'bg-yellow-500' :
                                status.status.toLowerCase() === 'paid' ? 'bg-purple-500' :
                                  'bg-gray-500'
                          }`}></div>
                        <span className="text-sm font-medium text-gray-300">{status.status}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-white">
                          {formatNumber(status.count)}
                        </div>
                        <div className="text-xs text-gray-500">
                          {status.percentage.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <PieChart className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No order data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="w-5 h-5 text-green-400" />
                  <h3 className="text-lg font-semibold text-white">Recent Orders</h3>
                </div>
                <button className="text-sm text-primary hover:text-primary/80">
                  View all
                </button>
              </div>
            </div>
            <div className="p-6">
              {stats?.recentOrders && stats.recentOrders.length > 0 ? (
                <div className="space-y-3">
                  {stats.recentOrders.slice(0, 5).map((order: any, index: number) => (
                    <div key={order._id || index} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">
                          Order #{order._id?.slice(-8) || 'N/A'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.user?.email || 'Unknown User'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-white">
                          {formatCurrency(order.totalAmount || 0)}
                        </p>
                        <span className={`inline-flex px-2 py-0.5 text-xs font-semibold rounded-full ${order.status === 'delivered' ? 'bg-green-900/50 text-green-400' :
                            order.status === 'shipped' ? 'bg-blue-900/50 text-blue-400' :
                              order.status === 'paid' ? 'bg-purple-900/50 text-purple-400' :
                                order.status === 'processing' ? 'bg-yellow-900/50 text-yellow-400' :
                                  'bg-gray-700 text-gray-300'
                          }`}>
                          {order.status || 'pending'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No recent orders</p>
                </div>
              )}
            </div>
          </div>

          {/* Platform Overview */}
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-semibold text-white">Platform Overview</h3>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-700">
                  <span className="text-sm font-medium text-gray-300">Total Products</span>
                  <span className="text-sm font-semibold text-white">
                    {formatNumber(stats?.totalProducts || 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-700">
                  <span className="text-sm font-medium text-gray-300">Total Revenue</span>
                  <span className="text-sm font-semibold text-white">
                    {formatCurrency(stats?.totalRevenue || 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-700">
                  <span className="text-sm font-medium text-gray-300">Total Orders</span>
                  <span className="text-sm font-semibold text-white">
                    {formatNumber(stats?.totalOrders || 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-700">
                  <span className="text-sm font-medium text-gray-300">Total Users</span>
                  <span className="text-sm font-semibold text-white">
                    {formatNumber(stats?.totalUsers || 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm font-medium text-gray-300">Avg Order Value</span>
                  <span className="text-sm font-semibold text-white">
                    {formatCurrency(avgOrderValue)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
