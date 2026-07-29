import express from 'express';
import expressAsyncHandler from 'express-async-handler';
import Stripe from 'stripe';
import Order from '../models/orderModel.js';
import { isAuth } from '../utils.js';

const stripeRouter = express.Router();

// Initialize Stripe
const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY ||
    'sk_test_51P1234567890abcdefghijklmnopqrstuvwxyz'
);

/**
 * GET /api/stripe/keys
 * Get Stripe public key for frontend
 */
stripeRouter.get(
  '/keys',
  expressAsyncHandler(async (req, res) => {
    res.send({
      publishableKey:
        process.env.STRIPE_PUBLISHABLE_KEY ||
        'pk_test_1234567890abcdefghijklmnopqr',
    });
  })
);

/**
 * POST /api/stripe/payment-intent
 * Create a Stripe payment intent
 */
stripeRouter.post(
  '/payment-intent',
  isAuth,
  expressAsyncHandler(async (req, res) => {
    try {
      const { amount, currency = 'usd', orderId } = req.body;

      if (!amount || amount <= 0) {
        return res.status(400).send({
          message: 'Valid amount is required',
        });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Amount in cents
        currency,
        metadata: {
          orderId: orderId || 'unknown',
          userId: req.user._id.toString(),
        },
      });

      res.send({
        clientSecret: paymentIntent.client_secret,
      });
    } catch (error) {
      console.error('Stripe payment intent error:', error);
      res.status(500).send({
        message: 'Error creating payment intent',
        error: error.message,
      });
    }
  })
);

/**
 * POST /api/stripe/confirm-payment
 * Confirm Stripe payment and update order
 */
stripeRouter.post(
  '/confirm-payment',
  isAuth,
  expressAsyncHandler(async (req, res) => {
    try {
      const { paymentIntentId, orderId } = req.body;

      if (!paymentIntentId || !orderId) {
        return res.status(400).send({
          message: 'paymentIntentId and orderId are required',
        });
      }

      // Retrieve payment intent from Stripe
      const paymentIntent = await stripe.paymentIntents.retrieve(
        paymentIntentId
      );

      if (paymentIntent.status !== 'succeeded') {
        return res.status(400).send({
          message: 'Payment was not successful',
          status: paymentIntent.status,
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
        id: paymentIntentId,
        status: 'COMPLETED',
        update_time: new Date().toISOString(),
        email_address: req.user.email,
      };

      const updatedOrder = await order.save();

      res.send({
        message: 'Payment confirmed successfully',
        order: updatedOrder,
      });
    } catch (error) {
      console.error('Stripe payment confirmation error:', error);
      res.status(500).send({
        message: 'Error confirming payment',
        error: error.message,
      });
    }
  })
);

/**
 * POST /api/stripe/webhook
 * Handle Stripe webhooks (for future use)
 */
stripeRouter.post(
  '/webhook',
  expressAsyncHandler(async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET || 'whsec_test_secret'
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle different event types
    switch (event.type) {
      case 'payment_intent.succeeded':
        console.log('PaymentIntent succeeded:', event.data.object);
        break;
      case 'payment_intent.payment_failed':
        console.log('PaymentIntent failed:', event.data.object);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  })
);

export default stripeRouter;
