// middleware/errorHandler.js
// Global error handler — catches any unhandled errors and returns a clean JSON response

function errorHandler(err, req, res, next) {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server' });
}

module.exports = errorHandler;