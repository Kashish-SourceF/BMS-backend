// Centralized error handler for all errors in the application

const errorHandler = (err, req, res, next) => {
  // Default to status 500 if no status is set
  const statusCode = err.status || 500;

  // Log the full stack trace for debugging (remove in production)
  console.error(err.stack);

  // Send standardized error response
  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || "Internal Server Error",
      // Include stack trace only in development mode
      ...(process.env.NODE_ENV === "development" && { stack: err.stack })
    }
  });
};

export default errorHandler;
