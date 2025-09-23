// Logs every incoming HTTP request with timestamp, method, and URL

module.exports = (req, res, next) => {
  const timestamp = new Date().toISOString(); // current time in ISO format
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  
  // Proceed to the next middleware or route handler
  next();
};
