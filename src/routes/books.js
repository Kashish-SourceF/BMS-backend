const express = require('express');
const router = express.Router();
const { readBooks, writeBooks } = require('../data/booksData');

// GET all books
router.get('/', (req, res) => {
  const books = readBooks();
  res.json({ success: true, data: books });
});

// GET a single book by ID
router.get('/:id', (req, res, next) => {
  const books = readBooks();
  const book = books.find(b => b.id === req.params.id);
  if (!book) {
    const err = new Error('Book not found');
    err.status = 404;
    return next(err);
  }
  res.json({ success: true, data: book });
});

// POST new book
router.post('/', async (req, res, next) => {
  try {
    const { title, author, year } = req.body;
    if (!title || !author || !Number.isInteger(+year)) {
      const err = new Error('Title, author, and numeric year are required');
      err.status = 400;
      return next(err);
    }
    const books = await readBooks();
    const numericIds = books.map(b => parseInt(b.id, 10)).filter(n => !Number.isNaN(n));
    const maxId = numericIds.length ? Math.max(...numericIds) : 0;
    const newBook = { id: String(maxId + 1), title, author, year: Number(year) };
    books.push(newBook);
    await writeBooks(books);
    res.status(201).json({ success: true, data: newBook });
  } catch (err) {
    next(err);
  }
});

// PUT  a book by ID
router.put('/:id', (req, res, next) => {
  const books = readBooks();
  const book = books.find(b => b.id === req.params.id);
  if (!book) {
    const err = new Error('Book not found');
    err.status = 404;
    return next(err);
  }
  const { title, author, year } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;
  if (year) book.year = year;
  writeBooks(books);
  res.json({ success: true, data: book });
});

// DELETE a book by ID
router.delete('/:id', (req, res, next) => {
  const books = readBooks();
  const index = books.findIndex(b => b.id === req.params.id);
  if (index === -1) {
    const err = new Error('Book not found');
    err.status = 404;
    return next(err);
  }
  //If found → Removes book from array using splice
  const deletedBook = books.splice(index, 1);
  writeBooks(books);
  res.json({ success: true, data: deletedBook[0] });
});

module.exports = router;
