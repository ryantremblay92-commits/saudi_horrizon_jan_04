import { useState, useEffect } from 'react';
import {
  Search,
  Download,
  Edit3,
  Package,
  AlertTriangle,
  CheckSquare,
  Square,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X
} from 'lucide-react';
import { getAdminProducts, updateProduct, exportProducts } from '@/api/admin';
import type { Product } from '@/api/admin';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/admin/StatusBadge';

interface StockAlert {
  id: string;
  productId: string;
  productName: string;
  currentStock: number;
  reorderPoint: number;
  status: 'low' | 'out' | 'reorder';
  lastAlert: Date;
}

export function AdminInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState('all');
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10);
  const [stockAlerts, setStockAlerts] = useState<StockAlert[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, stockFilter]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAdminProducts();
      setProducts(data);
      generateStockAlerts(data);
    } catch (err: any) {
      console.error('Failed to load products:', err);
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const generateStockAlerts = (products: Product[]) => {
    const alerts: StockAlert[] = [];

    products.forEach(product => {
      const reorderPoint = Math.floor(product.stock * 0.1);

      if (product.stock === 0) {
        alerts.push({
          id: `out-${product._id}`,
          productId: product._id,
          productName: product.name,
          currentStock: product.stock,
          reorderPoint,
          status: 'out',
          lastAlert: new Date()
        });
      } else if (product.stock <= reorderPoint) {
        alerts.push({
          id: `low-${product._id}`,
          productId: product._id,
          productName: product.name,
          currentStock: product.stock,
          reorderPoint,
          status: 'low',
          lastAlert: new Date()
        });
      } else if (product.stock <= reorderPoint * 1.5) {
        alerts.push({
          id: `reorder-${product._id}`,
          productId: product._id,
          productName: product.name,
          currentStock: product.stock,
          reorderPoint,
          status: 'reorder',
          lastAlert: new Date()
        });
      }
    });

    setStockAlerts(alerts);
  };

  const filterProducts = () => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (stockFilter !== 'all') {
      filtered = filtered.filter(product => {
        const reorderPoint = Math.floor(product.stock * 0.1);
        switch (stockFilter) {
          case 'in-stock':
            return product.stock > reorderPoint * 1.5;
          case 'low-stock':
            return product.stock > 0 && product.stock <= reorderPoint * 1.5;
          case 'out-of-stock':
            return product.stock === 0;
          default:
            return true;
        }
      });
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  };

  const handleSelectProduct = (productId: string) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedProducts(newSelected);
    setShowBulkActions(newSelected.size > 0);
  };

  const handleSelectAll = () => {
    const visibleProducts = getPaginatedProducts();
    if (selectedProducts.size === visibleProducts.length) {
      setSelectedProducts(new Set());
      setShowBulkActions(false);
    } else {
      const allVisibleIds = new Set(visibleProducts.map(product => product._id));
      setSelectedProducts(allVisibleIds);
      setShowBulkActions(true);
    }
  };

  const handleStockUpdate = async (productId: string, newStock: number) => {
    try {
      await updateProduct(productId, { stock: newStock });
      await loadProducts();
    } catch (err: any) {
      console.error('Failed to update stock:', err);
      setError(err.response?.data?.message || 'Failed to update stock');
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getPaginatedProducts = () => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const getStockStatus = (product: Product) => {
    const reorderPoint = Math.floor(product.stock * 0.1);

    if (product.stock === 0) {
      return { status: 'out', color: 'red', label: 'Out of Stock' };
    } else if (product.stock <= reorderPoint) {
      return { status: 'low', color: 'orange', label: 'Low Stock' };
    } else if (product.stock <= reorderPoint * 1.5) {
      return { status: 'reorder', color: 'yellow', label: 'Reorder Soon' };
    } else {
      return { status: 'good', color: 'green', label: 'In Stock' };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="h-8 bg-gray-700 rounded w-1/4 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2 animate-pulse"></div>
          </div>
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="p-6">
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="w-4 h-4 bg-gray-700 rounded animate-pulse"></div>
                    <div className="flex-1 h-4 bg-gray-700 rounded animate-pulse"></div>
                    <div className="w-20 h-4 bg-gray-700 rounded animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Inventory Management</h1>
              <p className="text-gray-400 mt-1">Monitor stock levels and manage inventory</p>
            </div>
            <Button
              onClick={() => exportProducts(Array.from(selectedProducts))}
              disabled={selectedProducts.size === 0}
              className="bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-700 disabled:text-gray-400"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stock Alerts */}
        {stockAlerts.length > 0 && (
          <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h3 className="text-lg font-semibold text-red-300">
                  Stock Alerts ({stockAlerts.length})
                </h3>
              </div>
              <button
                onClick={() => setStockAlerts([])}
                className="text-red-400 hover:text-red-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {stockAlerts.slice(0, 6).map((alert) => (
                <div key={alert.id} className="bg-gray-800 p-3 rounded border border-red-700/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-white text-sm">{alert.productName}</p>
                      <p className="text-xs text-gray-400">
                        Stock: {alert.currentStock} | Reorder: {alert.reorderPoint}
                      </p>
                    </div>
                    <StatusBadge status={alert.status === 'out' ? 'out_of_stock' : 'low_stock'} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filters and Search */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products by name, SKU, or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full bg-gray-700 border border-gray-600 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Stock Filter */}
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary"
            >
              <option value="all">All Products</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Bulk Actions */}
        {showBulkActions && (
          <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-300">
                {selectedProducts.size} product{selectedProducts.size !== 1 ? 's' : ''} selected
              </span>
              <div className="flex items-center space-x-2">
                <Button size="sm" className="bg-yellow-600 text-white hover:bg-yellow-700">
                  Bulk Stock Update
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-300">Error</h3>
                <div className="mt-2 text-sm text-red-400">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="flex items-center justify-end text-sm text-gray-400 mb-4">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
        </div>

        {/* Inventory Table */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    <button
                      onClick={handleSelectAll}
                      className="flex items-center space-x-1 hover:text-white"
                    >
                      {selectedProducts.size === getPaginatedProducts().length && getPaginatedProducts().length > 0 ? (
                        <CheckSquare className="w-4 h-4" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Current Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Reorder Point
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {getPaginatedProducts().map((product) => {
                  const stockStatus = getStockStatus(product);
                  const reorderPoint = Math.floor(product.stock * 0.1);

                  return (
                    <tr key={product._id} className="hover:bg-gray-700/30 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleSelectProduct(product._id)}
                          className="text-gray-400 hover:text-white"
                        >
                          {selectedProducts.has(product._id) ? (
                            <CheckSquare className="w-4 h-4" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            {product.image ? (
                              <img className="h-10 w-10 rounded-lg object-cover" src={product.image} alt={product.name} />
                            ) : (
                              <div className="h-10 w-10 rounded-lg bg-gray-700 flex items-center justify-center">
                                <Package className="w-5 h-5 text-gray-400" />
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-white">{product.name}</div>
                            <div className="text-sm text-gray-500">{product.sku} • {product.category}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            value={product.stock}
                            onChange={(e) => handleStockUpdate(product._id, parseInt(e.target.value) || 0)}
                            className="w-20 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-sm text-white"
                          />
                          <span className="text-sm text-gray-400">units</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {reorderPoint} units
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={stockStatus.color === 'green' ? 'in_stock' : stockStatus.color === 'yellow' ? 'low_stock' : 'out_of_stock'} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {formatCurrency(product.price * product.stock)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => { }}
                            className="text-primary hover:text-primary/80"
                            title="Edit product"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="bg-gray-800 px-4 py-3 border-t border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex-1 flex justify-between sm:hidden">
                  <Button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    Next
                  </Button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-400">
                      Showing{' '}
                      <span className="font-medium">{(currentPage - 1) * productsPerPage + 1}</span>
                      {' '}to{' '}
                      <span className="font-medium">
                        {Math.min(currentPage * productsPerPage, filteredProducts.length)}
                      </span>
                      {' '}of{' '}
                      <span className="font-medium">{filteredProducts.length}</span>
                      {' '}results
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage(1)}
                      disabled={currentPage === 1}
                      className="h-8 w-8 border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <ChevronsLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="h-8 w-8 border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-gray-400">
                      Page {currentPage} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="h-8 w-8 border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage(totalPages)}
                      disabled={currentPage === totalPages}
                      className="h-8 w-8 border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <ChevronsRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
