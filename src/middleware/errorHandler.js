function errorHandler(err, req, res, next) {
  console.error("❌ Error Middleware:", err.message);

  res.status(500).json({
    success: false,
    error: err.message || "Server Error",
  });
}

module.exports = errorHandler;
