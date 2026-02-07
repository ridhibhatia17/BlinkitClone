const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Create order
router.post('/create', async (req, res) => {
  try {
    const { items, userDetails, couponCode, subtotal, totalAmount } = req.body;
    const userId = req.userId;

    if (!items || !userDetails || !subtotal || !totalAmount) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const order = new Order({
      userId,
      items,
      userDetails,
      couponCode,
      subtotal,
      totalAmount,
      status: 'pending',
    });

    await order.save();

    await Cart.findOneAndUpdate(
      { userId },
      { items: [], totalAmount: 0 },
      { new: true }
    );

    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get orders by user ID
router.get('/user', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId })
      .populate('items.productId')
      .sort({ createdAt: -1 }); // Sort by createdAt descending
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get order by ID
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.productId');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (order.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized to access this order' });
    }
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// Validate coupon
router.post('/validate-coupon', async (req, res) => {
  try {
    const { couponCode, subtotal } = req.body;
    if (couponCode === 'FLAT10') {
      const discount = subtotal * 0.1;
      return res.json({ isValid: true, discount });
    }
    res.json({ isValid: false, message: 'Invalid coupon code' });
  } catch (error) {
    console.error('Error validating coupon:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;