// ---------------------------------------------------------------------------
// Centralized error handler middleware
// ---------------------------------------------------------------------------
// Express identifies this as an error handler because it has 4 parameters.
// Any time we call next(error) or throw inside an async handler, Express
// routes the error here instead of crashing the server.
//
// This gives us ONE place to format error responses consistently, instead
// of writing try/catch in every single route.

const errorHandler = (err, req, res, next) => {
  // Log the error for debugging (in production, you'd use a real logger)
  console.error(`[ERROR] ${err.name}: ${err.message}`);

  // If it's our custom ApiError, use its status code
  // Otherwise, default to 500 (Internal Server Error)
  const statusCode = err.statusCode || 500;
  const message = err.statusCode ? err.message : "Internal server error";

  res.status(statusCode).json({
    error: {
      status: statusCode,
      message: message,
    },
  });
}

module.exports = errorHandler;
