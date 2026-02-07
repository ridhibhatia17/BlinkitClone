const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const DeliveryPartner = require('../models/DeliveryPartner');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Get Razorpay keys
router.get('/keys', (req, res) => {
  try {
    const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
    if (!razorpayKeyId) {
      return res.status(500).json({ message: 'Razorpay key not configured' });
    }
    res.json({ razorpayKeyId });
  } catch (error) {
    console.error('Error fetching Razorpay keys:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create Razorpay order
router.post('/razorpay/create-order', async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const options = {
      amount: order.totalAmount * 100,
      currency: 'INR',
      receipt: orderId,
    };

    const razorpayOrder = await razorpay.orders.create(options);
    res.json({
      razorpayOrderId: razorpayOrder.id,
      amount: options.amount,
      currency: options.currency,
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify Razorpay payment
router.post('/razorpay/verify-payment', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      // Update order to confirmed and set estimated delivery
      const estimatedDelivery = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now
      await Order.findByIdAndUpdate(orderId, {
        paymentId: razorpay_payment_id,
        status: 'confirmed',
        estimatedDelivery
      });

      // Schedule delivery partner assignment (2-3 minutes)
      const assignDelay = Math.floor(Math.random() * (180000 - 120000 + 1)) + 120000; // Random 2-3 min
      setTimeout(async () => {
        try {
          const order = await Order.findById(orderId);
          if (order.status !== 'confirmed') return; // Skip if status changed
          const partners = await DeliveryPartner.find();
          if (partners.length === 0) return; // No partners available
          const randomPartner = partners[Math.floor(Math.random() * partners.length)];
          await Order.findByIdAndUpdate(orderId, {
            status: 'out_for_delivery',
            deliveryPartnerId: randomPartner._id
          });
          console.log(`Assigned delivery partner ${randomPartner.name} to order ${orderId}`);

          // Schedule delivery completion (10-15 minutes from assignment)
          const deliveryDelay = Math.floor(Math.random() * (900000 - 600000 + 1)) + 600000; // Random 10-15 min
          setTimeout(async () => {
            try {
              const order = await Order.findById(orderId);
              if (order.status !== 'out_for_delivery') return; // Skip if status changed
              await Order.findByIdAndUpdate(orderId, {
                status: 'delivered',
                estimatedDelivery: new Date()
              });
              console.log(`Order ${orderId} marked as delivered`);
            } catch (error) {
              console.error(`Error marking order ${orderId} as delivered:`, error);
            }
          }, deliveryDelay);
        } catch (error) {
          console.error(`Error assigning delivery partner for order ${orderId}:`, error);
        }
      }, assignDelay);

      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;