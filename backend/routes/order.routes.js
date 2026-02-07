// backend/routes/order.routes.js
import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

/* ───────── CREATE ORDER ───────── */
router.post('/', async (req, res) => {
  try {
    console.log('Creating order:', req.body);
    
    const order = new Order(req.body);
    await order.save();
    
    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      orderNumber: order.orderNumber,
      total: order.total,
      orderId: order._id
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error creating order', 
      error: error.message 
    });
  }
});

/* ───────── GET USER ORDERS ───────── */
router.get('/user/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ───────── GET SINGLE ORDER ───────── */
router.get('/:orderId', async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ───────── UPDATE ORDER STATUS ───────── */
router.patch('/:orderId/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;