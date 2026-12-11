const mongoose = require('mongoose');

const errorHandler = (err, _req, res, _next) => {
  console.error('Error:', err.message);

  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      responseMessage: `Invalid ID format: ${err.value}`,
    });
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      responseMessage: messages.join(', '),
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    responseMessage: err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
