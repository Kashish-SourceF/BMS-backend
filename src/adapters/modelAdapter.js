// modelAdapter.js
// Purpose: Converts data between frontend-friendly format and Sequelize backend model structure.

import ModelFactory from '../factories/modelFactory.js';

const Author = ModelFactory.getModel('author');
const Category = ModelFactory.getModel('category');
const Book = ModelFactory.getModel('book');

/**
 * ======================
 *   BOOK ADAPTER
 * ======================
 */

// Converts frontend book object -> backend model structure
export async function toBackendBook(frontendBook) {
  try {
  const author = await Author.findOne({ where: { author: frontendBook.author } });
    const category = await Category.findOne({ where: { genre: frontendBook.genre } });

   return {
  id: frontendBook.id || null,
  title: frontendBook.title,
  author_id: author ? author.id : null,
  category_id: category ? category.id : null,
  isbn: frontendBook.isbn || null,
  publication_date: frontendBook.publication_date || null,
  price: frontendBook.price || null,
};
  } catch (error) {
    console.error('Error in toBackendBook adapter:', error);
    throw error;
  }
}

// Converts backend Book (with included Author & Category) -> frontend-friendly object
export function toFrontendBook(backendBook) {
  return {
    id: backendBook.id,
    title: backendBook.title,
    author_id: backendBook.author_id,
    category_id: backendBook.category_id, 
    isbn: backendBook.isbn || '',
    publication_date: backendBook.publication_date || '',
    price: backendBook.price || '',
        author: backendBook.author || '', // expects include: Author
    genre: backendBook.category || '', // expects include: Category
  };
}

/**
 * ======================
 *   AUTHOR ADAPTER
 * ======================
 */

// Converts frontend Author object -> backend format
export function toBackendAuthor(frontendAuthor) {
  return {
    id: frontendAuthor.id || null,
    author: frontendAuthor.author, // frontend field is 'author'
  };
}

// Converts backend Author model -> frontend format
export function toFrontendAuthor(backendAuthor) {
  return {
    id: backendAuthor.id,
    author: backendAuthor.author,
  };
}

/**
 * ======================
 *   CATEGORY ADAPTER
 * ======================
 */

// Converts frontend Category object -> backend format
export function toBackendCategory(frontendCategory) {
  return {
    id: frontendCategory.id || null,
    genre: frontendCategory.genre,
  };
}

// Converts backend Category model -> frontend format
export function toFrontendCategory(backendCategory) {
  return {
    id: backendCategory.id,
    genre: backendCategory.genre,
  };
}

/**
 * ======================
 *   GENERALIZED EXPORTS
 * ======================
 */

const modelAdapter = {
  // Book
  toBackendBook,
  toFrontendBook,
  // Author
  toBackendAuthor,
  toFrontendAuthor,
  // Category
  toBackendCategory,
  toFrontendCategory,
};

export default modelAdapter;
