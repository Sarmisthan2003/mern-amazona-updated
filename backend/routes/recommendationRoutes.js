import express from 'express';
import expressAsyncHandler from 'express-async-handler';
import Product from '../models/productModel.js';
import Anthropic from '@anthropic-ai/sdk';

const recommendationRouter = express.Router();

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * GET /api/recommendations
 * Get AI-powered product recommendations based on items in cart
 * Query params: cartItems (JSON string array of product objects)
 */
recommendationRouter.get(
  '/',
  expressAsyncHandler(async (req, res) => {
    try {
      const { cartItems } = req.query;

      if (!cartItems) {
        return res.status(400).send({
          message: 'cartItems parameter is required',
        });
      }

      let items = [];
      try {
        items = JSON.parse(decodeURIComponent(cartItems));
      } catch (err) {
        return res.status(400).send({
          message: 'Invalid cartItems format',
        });
      }

      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).send({
          message: 'cartItems must be a non-empty array',
        });
      }

      // Build context from cart items
      const cartContext = items
        .map((item) => `${item.name} (Category: ${item.category || 'General'})`)
        .join(', ');

      // Get all available products
      const allProducts = await Product.find().lean();

      if (allProducts.length === 0) {
        return res.status(404).send({
          message: 'No products available for recommendations',
        });
      }

      // Prepare product list for Claude
      const productList = allProducts
        .map((p) => `- ${p.name} (${p.category}, $${p.price})`)
        .join('\n');

      // Call Claude API for recommendations
      const message = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 500,
        messages: [
          {
            role: 'user',
            content: `You are an e-commerce AI assistant. Based on the customer's cart items, recommend 3-5 complementary products.

Cart Items: ${cartContext}

Available Products:
${productList}

Please recommend products that would complement the items already in the cart. For each recommendation, provide:
1. The exact product name
2. A brief explanation (one sentence) of why it complements the cart items

Format your response as a simple list.`,
          },
        ],
      });

      // Parse Claude's response to extract product recommendations
      const responseText =
        message.content[0].type === 'text' ? message.content[0].text : '';

      // Extract recommended product names from the response
      const recommendedNames = responseText
        .split('\n')
        .filter((line) => line.trim().startsWith('-'))
        .map((line) => {
          // Extract product name (usually the first part before parentheses)
          const match = line.match(/^-\s*([^(]+)/);
          return match ? match[1].trim() : null;
        })
        .filter(Boolean);

      // Find matching products from database
      const recommendedProducts = recommendedNames
        .map((name) => {
          return allProducts.find(
            (p) => p.name.toLowerCase() === name.toLowerCase()
          );
        })
        .filter(Boolean)
        .slice(0, 5);

      if (recommendedProducts.length === 0) {
        // Fallback: return random products from a different category
        const differentCategoryProducts = allProducts
          .filter(
            (p) =>
              !items.some((item) => item.category === p.category) &&
              p.countInStock > 0
          )
          .slice(0, 5);

        return res.send({
          recommendations: differentCategoryProducts,
          explanation: 'Based on available products in our store',
        });
      }

      res.send({
        recommendations: recommendedProducts,
        explanation: responseText,
      });
    } catch (error) {
      console.error('Recommendation error:', error);

      // Fallback to random products if AI call fails
      try {
        const fallbackProducts = await Product.find()
          .limit(5)
          .lean();

        return res.send({
          recommendations: fallbackProducts,
          explanation:
            'Showing popular products from our store (AI service temporarily unavailable)',
        });
      } catch (fallbackError) {
        res.status(500).send({
          message: 'Error generating recommendations',
        });
      }
    }
  })
);

export default recommendationRouter;
