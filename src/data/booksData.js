const fs = require('fs').promises; // async fs
const path = require('path');
const booksFile = path.join(__dirname, 'booksData.json');

async function readBooks() {
  try {
    const data = await fs.readFile(booksFile, 'utf8'); // ✅ use await fs.readFile
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') return []; // file doesn't exist → return empty array
    throw err;
  }
}

async function writeBooks(books) {
  await fs.writeFile(booksFile, JSON.stringify(books, null, 2), 'utf8'); // ✅ async write
}

module.exports = { readBooks, writeBooks };
