const express = require('express');
const { predictPrice } = require('../services/geminiService');

const router = express.Router();

// POST /api/ai/predict-price
router.post('/predict-price', async (req, res) => {
  const { name, description, category } = req.body || {};

  try {
    const jsonResponse = await predictPrice(name, description, category);
    if (!jsonResponse) {
      return res.status(502).json({
        error: 'AI service failed to generate a valid response. Please check backend logs.',
      });
    }

    try {
      const parsed = JSON.parse(jsonResponse);
      return res.status(200).json(parsed);
    } catch {
      return res.status(200).json({ raw_response: jsonResponse });
    }
  } catch (err) {
    if (err.statusCode === 429) {
      return res.status(429).json({ error: 'AI Quota Exceeded. Please wait 1 minute.' });
    }
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
