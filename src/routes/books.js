const express = require('express');
const router = express.Router();
const { readBooks, writeBooks } = require('../data/booksData');

// GET all books
router.get('/', async (req, res, next) => {
  try {
    const books = await readBooks();
    res.json({ success: true, data: books });
  } catch (err) {
    next(err);
  }
});

// GET a single book by ID
router.get('/:id', async (req, res, next) => {
  try {
    const books = await readBooks();
    const book = books.find(b => b.id === req.params.id);
    if (!book) {
      const err = new Error('Book not found');
      err.status = 404;
      return next(err);
    }
    res.json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
});

// POST new book
router.post('/', async (req, res, next) => {
  try {
    const { title, author, category } = req.body;

    if (!title || !author || !category) {
      const err = new Error('Title, author, and category are required');
      err.status = 400;
      return next(err);
    }

    const books = await readBooks();
    const numericIds = books.map(b => parseInt(b.id, 10)).filter(n => !isNaN(n));
    const maxId = numericIds.length ? Math.max(...numericIds) : 0;

    const newBook = { id: String(maxId + 1), title, author, category };
    books.push(newBook);
    await writeBooks(books);

    res.status(201).json({ success: true, data: newBook });
  } catch (err) {
    next(err);
  }
});


// PUT a book by ID
router.put('/:id', async (req, res, next) => {
  try {
    const books = await readBooks();
    const book = books.find(b => b.id === req.params.id);

    if (!book) {
      const err = new Error('Book not found');
      err.status = 404;
      return next(err);
    }

    const { title, author, category } = req.body;

    if (title) book.title = title;
    if (author) book.author = author;
    if (category) book.category = category;

    await writeBooks(books);
    res.json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
});


// DELETE a book by ID
router.delete('/:id', async (req, res, next) => {
  try {
    const books = await readBooks();
    const index = books.findIndex(b => b.id === req.params.id);
    if (index === -1) {
      const err = new Error('Book not found');
      err.status = 404;
      return next(err);
    }
    // Remove the book
    const deletedBook = books.splice(index, 1);
    // Renumber remaining books
    books.forEach((b, i) => {
      b.id = String(i + 1);
    });
    // Save updated books
    await writeBooks(books);
    res.json({ success: true, data: deletedBook[0] });
  } catch (err) {
    next(err);
  }
});


module.exports = router;
