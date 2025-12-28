import express from 'express';
import { Request, Response } from 'express';
import adminAuthMiddleware from '../middlewares/adminAuth';
import User from '../models/User';
import Product from '../models/Product';
import Order from '../models/Order';

const router = express.Router();

// All admin routes require authentication
router.use(adminAuthMiddleware);

// Get admin dashboard statistics
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue
    ] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    ]);

    const recentOrders = await Order.find()
      .populate('user', 'email')
      .sort({ createdAt: -1 })
      .limit(10);

    const monthlyRevenue = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().getFullYear(), 0, 1)
          }
        }
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          sales: { $sum: '$totalAmount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      recentOrders,
      monthlyRevenue
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ error: 'Failed to fetch admin statistics' });
  }
});

// Get all users
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Update user role
router.patch('/users/:id/role', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    
    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    );
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
});

// Update user status
router.patch('/users/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;
    
    const user = await User.findByIdAndUpdate(
      id,
      { isActive },
      { new: true }
    );
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error updating user status:', error);
    res.status(500).json({ error: 'Failed to update user status' });
  }
});

// Get all products
router.get('/products', async (req: Request, res: Response) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Create new product
router.post('/products', async (req: Request, res: Response) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update product
router.patch('/products/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete product
router.delete('/products/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// Get all orders
router.get('/orders', async (req: Request, res: Response) => {
  try {
    const orders = await Order.find()
      .populate('user', 'email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Update order status
router.patch('/orders/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('user', 'email');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// Bulk update users
router.patch('/users/bulk', async (req: Request, res: Response) => {
  try {
    const { userIds, updateData } = req.body;
    
    const result = await User.updateMany(
      { _id: { $in: userIds } },
      { $set: updateData }
    );
    
    res.json({ message: 'Users updated successfully', modifiedCount: result.modifiedCount });
  } catch (error) {
    console.error('Error bulk updating users:', error);
    res.status(500).json({ error: 'Failed to bulk update users' });
  }
});

// Export users
router.get('/users/export', async (req: Request, res: Response) => {
  try {
    const { userIds } = req.query;
    const query = userIds ? { _id: { $in: (userIds as string).split(',') } } : {};
    
    const users = await User.find(query).select('-password');
    
    // Create CSV content
    const csvHeaders = 'ID,Email,Role,Is Active,Created At,Last Login\n';
    const csvData = users.map(user => 
      `${user._id},${user.email},${user.role},${user.isActive},${user.createdAt},${user.lastLoginAt || 'Never'}`
    ).join('\n');
    
    const csvContent = csvHeaders + csvData;
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=users-export-${new Date().toISOString().split('T')[0]}.csv`);
    res.send(csvContent);
  } catch (error) {
    console.error('Error exporting users:', error);
    res.status(500).json({ error: 'Failed to export users' });
  }
});

// Bulk delete products
router.delete('/products/bulk', async (req: Request, res: Response) => {
  try {
    const { productIds } = req.body;
    
    const result = await Product.deleteMany({
      _id: { $in: productIds }
    });
    
    res.json({ message: 'Products deleted successfully', deletedCount: result.deletedCount });
  } catch (error) {
    console.error('Error bulk deleting products:', error);
    res.status(500).json({ error: 'Failed to bulk delete products' });
  }
});

// Export products
router.get('/products/export', async (req: Request, res: Response) => {
  try {
    const { productIds } = req.query;
    const query = productIds ? { _id: { $in: (productIds as string).split(',') } } : {};
    
    const products = await Product.find(query);
    
    // Create CSV content
    const csvHeaders = 'ID,Name,SKU,Price,Stock,Category,In Stock,Created At\n';
    const csvData = products.map(product => 
      `${product._id},"${product.name}",${product.sku},${product.price},${product.stock},"${product.category}",${product.inStock},${product.createdAt}`
    ).join('\n');
    
    const csvContent = csvHeaders + csvData;
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=products-export-${new Date().toISOString().split('T')[0]}.csv`);
    res.send(csvContent);
  } catch (error) {
    console.error('Error exporting products:', error);
    res.status(500).json({ error: 'Failed to export products' });
  }
});

// Export orders
router.get('/orders/export', async (req: Request, res: Response) => {
  try {
    const { orderIds } = req.query;
    const query = orderIds ? { _id: { $in: (orderIds as string).split(',') } } : {};
    
    const orders = await Order.find(query).populate('user', 'email');
    
    // Create CSV content
    const csvHeaders = 'ID,Customer Email,Total Amount,Status,Created At,Shipping City,Shipping Country\n';
    const csvData = orders.map(order => 
      `${order._id},${order.user?.email || 'Unknown'},${order.totalAmount},${order.status},${order.createdAt},${order.shippingAddress?.city || ''},${order.shippingAddress?.country || ''}`
    ).join('\n');
    
    const csvContent = csvHeaders + csvData;
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=orders-export-${new Date().toISOString().split('T')[0]}.csv`);
    res.send(csvContent);
  } catch (error) {
    console.error('Error exporting orders:', error);
    res.status(500).json({ error: 'Failed to export orders' });
  }
});

export default router;