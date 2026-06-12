/**
 * Central error handler — always respond with JSON.
 */

function errorHandler(err, req, res, next) {
  console.error(err.message);

  const status = err.status || 500;
  const message = err.message || "Internal server error";

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
