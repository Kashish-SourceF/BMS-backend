//fs-> file sysytem built-in Node.js module for readFileSync and write
const fs = require('fs').promises;
//path-> built-in Node.js module for handling and transforming file paths
const path = require('path');
const booksFile = path.join(__dirname, 'booksData.json');

async function readBooks() {
  const data = fs.readFileSync(booksFile, 'utf8');
  return JSON.parse(data);
}

async function writeBooks(books) {
  fs.writeFileSync(booksFile, JSON.stringify(books, null, 2), 'utf8');
}

module.exports = {
  readBooks,
  writeBooks
};
