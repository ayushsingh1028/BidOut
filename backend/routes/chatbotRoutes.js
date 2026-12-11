const express = require('express');
const Product = require('../models/Product');
const { ProductStatus } = require('../config/constants');
const { generateContent } = require('../services/geminiService');

const router = express.Router();

const extractActions = (reply, role) => {
  const lower = (reply || '').toLowerCase();
  const actions = [];
  if (lower.includes('register') || lower.includes('sign up')) actions.push('Go to Register');
  if (lower.includes('login') || lower.includes('log in')) actions.push('Go to Login');
  if (lower.includes('bid')) actions.push('View Live Auctions');
  if (lower.includes('sell') && role.toLowerCase() === 'seller') actions.push('Add Product');
  if (actions.length === 0) actions.push('Browse Auctions');
  return actions;
};

const handleRuleBasedFallback = (query, role, page) => {
  if (query.includes('register') || query.includes('sign up')) {
    return {
      reply: "To create an account, click the 'Register' button in the navigation bar.",
      actions: ['Go to Register'],
    };
  }
  if (query.includes('login') || query.includes('sign in')) {
    return {
      reply: "You can log in with your email and password from the 'Login' page.",
      actions: ['Go to Login'],
    };
  }
  if (query.includes('bid')) {
    if (page === 'product page') {
      return {
        reply: 'To place a bid, use the bidding box below the product details.',
        actions: ['Place Bid Now'],
      };
    }
    return {
      reply: 'You can place bids on any live auction items listed in our catalog.',
      actions: ['View Live Auctions'],
    };
  }
  if (query.includes('sell') || query.includes('listing')) {
    if (role.toLowerCase() !== 'seller') {
      return {
        reply: 'Only Sellers can list items. Please register for a seller account.',
        actions: ['Apply for Seller'],
      };
    }
    return {
      reply: 'You can list new items for auction from your Seller Dashboard.',
      actions: ['Go to Dashboard', 'Add Product'],
    };
  }
  return {
    reply: "I'm having trouble connecting to my AI brain right now, but I can help with basic navigation!",
    actions: ['Browse Auctions', 'Contact Support'],
  };
};

// POST /api/chatbot/ask
router.post('/ask', async (req, res) => {
  const query = (req.body?.userQuery || '').trim();
  const role = req.body?.userRole || 'guest';
  const page = req.body?.currentPage || 'homepage';

  if (!query || query.toLowerCase() === 'hello' || query.toLowerCase() === 'hi') {
    if (role.toLowerCase() === 'guest') {
      return res.status(200).json({
        reply: 'Hello! Welcome to our auction platform. How can I help you today?',
        actions: ['How to Register', 'Browse Auctions'],
      });
    }
    return res.status(200).json({
      reply: 'Hello! Welcome back!',
      actions: ['View Recommended', 'Search Items'],
    });
  }

  try {
    const stopWords = ['this', 'that', 'there', 'where', 'have', 'want', 'find'];
    const searchKeyword = query
      .toLowerCase()
      .split(/\s+/)
      .find((w) => w.length > 3 && !stopWords.includes(w));

    let products = searchKeyword
      ? await Product.find({
          name: { $regex: searchKeyword, $options: 'i' },
          status: ProductStatus.AVAILABLE,
        }).populate('category')
      : await Product.find({ status: ProductStatus.AVAILABLE }).populate('category');

    let inventoryNote = '';
    if (products.length === 0 && searchKeyword) {
      inventoryNote = `No products found matching "${searchKeyword}". `;
      products = await Product.find({ status: ProductStatus.AVAILABLE }).populate('category');
    }

    const inventory = products
      .slice(0, 15)
      .map((p) => `- ${p.name} (${p.category?.name || 'General'}) Price: ${p.price}`)
      .join('\n');

    const prompt =
      `You are an AI assistant for an Online Bidding System. User Role: ${role}. Context: ${page}. ` +
      `User Query: "${query}". Relevant Products:\n${inventoryNote}${inventory}\n` +
      `Answer the user's question accurately based on the data provided. ` +
      `If they ask for recommendations, suggest the most relevant items from the list. ` +
      `Keep response concise (max 3 sentences).`;

    const aiReply = await generateContent(prompt);
    if (aiReply && aiReply.trim()) {
      return res.status(200).json({
        reply: aiReply.trim(),
        actions: extractActions(aiReply, role),
      });
    }
  } catch (err) {
    console.error('Chatbot AI error, falling back to rules:', err.message);
  }

  return res.status(200).json(handleRuleBasedFallback(query.toLowerCase(), role, page));
});

module.exports = router;
