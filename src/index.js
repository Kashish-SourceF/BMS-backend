import express from 'express';
import cors from 'cors';
import booksRouter from './routes/books.js';
import authorsRouter from './routes/authors.js';
import categoriesRouter from './routes/categories.js';
import logger from './middleware/logger.js';
import errorHandler from './middleware/errorHandler.js';


const app = express();
const PORT = 3300;

// Middleware
app.use(cors());

app.use(express.json());       //JSON parser

app.use(logger);               //Custom logger middleware

//Routes
app.use('/api/books', booksRouter);
app.use('/api/authors', authorsRouter);
app.use('/api/categories', categoriesRouter);

// Error handler 
app.use(errorHandler);

app.get("/",(res,resp)=>{
  resp.send("Home Page");
});

//  Start server
app.listen(PORT, () => {
  console.log(`📚 BMS API running at http://localhost:${PORT}/api/books`);
});