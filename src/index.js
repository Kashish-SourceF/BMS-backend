require('dotenv').config();
const express = require('express');
// allows ur forntend to run on a different port
const cors = require('cors');
//Logs HTTP requests in the console for debugging
const morgan = require('morgan');
// import custom middlewares
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
//initializes express app
const app = express();

// Built-in middleware
app.use(express.json()); // parse JSON body

// Third-party middleware
app.use(cors());       // enable CORS
app.use(morgan('dev')); // HTTP request logger (development use)

// Custom logging middleware
app.use(logger);

//root route
app.get('/', (req, res) => {
  res.json({ message: 'BMS API is running!' });
});


const booksRoutes = require('./routes/books');
// Book routes
app.use('/books', booksRoutes);

// Centralized error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
//Starts the server and begins listening for HTTP requests
app.listen(PORT, () => {
  console.log(`BMS API running on http://localhost:${PORT}`);
});
      



//CORS → Morgan → Logger → Routes → ErrorHandler