import express from 'express';
import expressAsyncHandler from 'express-async-handler';
import Razorpay from 'razorpay';
import Order from '../models/orderModel.js';
import { isAuth } from '../utils.js';

const razorpayRouter = express.Router();

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_1DP5MMOk6cuIgg',
  key_secret:
    process.env.RAZORPAY_KEY_SECRET || '3jnSRHsCJrBM6ZKzsV5EJyIL',
});

/**
 * GET /api/razorpay/keys
 * Get Razorpay public key for frontend
 */
razorpayRouter.get(
  '/keys',
  expressAsyncHandler(async (req, res) => {
    res.send({
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_1DP5MMOk6cuIgg',
    });
  })
);

/**
 * POST /api/razorpay/orders
 * Create a Razorpay order
 */
razorpayRouter.post(
  '/orders',
  isAuth,
  expressAsyncHandler(async (req, res) => {
    try {
      const { amount, currency = 'INR', orderId } = req.body;

      if (!amount || amount <= 0) {
        return res.status(400).send({
          message: 'Valid amount is required',
        });
      }

      const options = {
        amount: Math.round(amount * 100), // Amount in paise
        currency,
        receipt: `receipt_${orderId || Date.now()}`,
      };

      const razorpayOrder = await razorpay.orders.create(options);

      res.send({
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
      });
    } catch (error) {
      console.error('Razorpay order creation error:', error);
      res.status(500).send({
        message: 'Error creating Razorpay order',
        error: error.message,
      });
    }
  })
);

/**
 * POST /api/razorpay/verify
 * Verify Razorpay payment
 */
razorpayRouter.post(
  '/verify',
  isAuth,
  expressAsyncHandler(async (req, res) => {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        orderId,
      } = req.body;

      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).send({
          message: 'Missing payment verification details',
        });
      }

      // Verify signature
      const crypto = await import('crypto');
      const body = razorpay_order_id + '|' + razorpay_payment_id;
      const expectedSignature = crypto
        .createHmac(
          'sha256',
          process.env.RAZORPAY_KEY_SECRET || '3jnSRHsCJrBM6ZKzsV5EJyIL'
        )
        .update(body)
        .digest('hex');

      if (expectedSignature !== razorpay_signature) {
        return res.status(400).send({
          message: 'Invalid payment signature',
        });
      }

      // Update order with payment details
      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).send({
          message: 'Order not found',
        });
      }

      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: razorpay_payment_id,
        status: 'VERIFIED',
        update_time: new Date().toISOString(),
        email_address: req.user.email,
      };

      const updatedOrder = await order.save();

      res.send({
        message: 'Payment verified successfully',
        order: updatedOrder,
      });
    } catch (error) {
      console.error('Payment verification error:', error);
      res.status(500).send({
        message: 'Error verifying payment',
        error: error.message,
      });
    }
  })
);

export default razorpayRouter;
