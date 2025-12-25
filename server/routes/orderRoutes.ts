import express from 'express';
import { requireUser } from './middlewares/auth';
import { ShippingService } from '../services/shippingService';
import Order from '../models/Order';

const router = express.Router();

// Get shipping rates for order
router.post('/shipping-rates', requireUser(['user']), async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId).populate('items.product');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Calculate parcel dimensions and weight from order items
    const parcel = calculateParcelFromOrder(order);

    const warehouseAddress: any = JSON.parse(process.env.WAREHOUSE_ADDRESS || '{}');

    const rates = await ShippingService.getRates(
      warehouseAddress,
      order.shippingAddress,
      parcel
    );

    res.json({ rates });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get shipping rates' });
  }
});

// Create shipping label
router.post('/create-label', requireUser(['user']), async (req, res) => {
  try {
    const { orderId, rateId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const warehouseAddress: any = JSON.parse(process.env.WAREHOUSE_ADDRESS || '{}');

    const parcel = calculateParcelFromOrder(order);
    const label = await ShippingService.createLabel(
      warehouseAddress,
      order.shippingAddress,
      parcel,
      rateId
    );

    // Update order with tracking info
    order.trackingNumber = label.trackingNumber;
    order.status = 'shipped';
    await order.save();

    res.json({
      trackingNumber: label.trackingNumber,
      labelUrl: label.labelUrl,
      order: order
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create shipping label' });
  }
});

// Track package
router.get('/track/:trackingNumber', requireUser(['user']), async (req, res) => {
  try {
    const { trackingNumber } = req.params;
    const { carrier } = req.query;

    const tracking = await ShippingService.trackPackage(trackingNumber, carrier as string);
    res.json(tracking);
  } catch (error) {
    res.status(500).json({ message: 'Failed to track package' });
  }
});

function calculateParcelFromOrder(order: any) {
  // Calculate total weight and dimensions from order items
  let totalWeight = 0;
  let maxLength = 0, maxWidth = 0, maxHeight = 0;

  order.items.forEach((item: any) => {
    totalWeight += (item.product.weight || 1) * item.quantity;
    maxLength = Math.max(maxLength, item.product.length || 10);
    maxWidth = Math.max(maxWidth, item.product.width || 10);
    maxHeight = Math.max(maxHeight, item.product.height || 10);
  });

  return {
    length: maxLength,
    width: maxWidth,
    height: maxHeight,
    weight: totalWeight,
    distance_unit: 'in',
    mass_unit: 'lb'
  };
}

export default router;