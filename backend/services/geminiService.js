const generateContent = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const apiUrl = process.env.GEMINI_API_URL;
  if (!apiKey || !apiUrl) return null;

  try {
    const response = await fetch(`${apiUrl}${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`Gemini API Error (${response.status}):`, errText);
      if (response.status === 429) {
        const err = new Error('AI Quota Exceeded. Please wait 1 minute.');
        err.statusCode = 429;
        throw err;
      }
      return null;
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || null;
  } catch (error) {
    if (error.statusCode === 429) throw error;
    console.error('Gemini Service Error:', error.message);
    return null;
  }
};

const predictPrice = async (productName, description, categoryName) => {
  const prompt =
    `Predict the fair market selling price range for a used item in an online auction.\n` +
    `Category: ${categoryName || 'General'}\n` +
    `Item Name: ${productName || 'Item'}\n` +
    `Description: ${description || ''}\n` +
    `Return valid JSON ONLY. No markdown, no extra text. Format: {"min_price": 100, "max_price": 200, "currency": "INR", "reasoning": "..."}`;

  const text = await generateContent(prompt);
  if (!text) return null;

  const match = text.match(/\{[\s\S]*\}/);
  return match ? match[0].trim() : null;
};

module.exports = { generateContent, predictPrice };
