'use strict';

import connection from '../config/connection.js'; // import your Sequelize instance

export async function up(queryInterface, Sequelize) {
  const { author_model: Author, category_model: Category, book_model: Book } = connection;

  // Get existing authors and categories
  const authors = await Author.findAll({ attributes: ['id', 'author'] });
  const categories = await Category.findAll({ attributes: ['id', 'genre'] });

  // Map names to IDs (example: first Fantasy category)
  const fantasyCategory = categories.find(c => c.genre === 'Fantasy');
  if (!fantasyCategory) throw new Error('Fantasy category not found');

  const booksData = [
    {
      title: "Harry Potter and the Philosopher's Stone",
      author_id: authors.find(a => a.author === 'J.K. Rowling').id,
      category_id: fantasyCategory.id,
      isbn: '9780747532699',
      publication_date: '1997-06-26',
      price: 19.99
    },
    {
      title: 'A Game of Thrones',
      author_id: authors.find(a => a.author === 'George R.R. Martin').id,
      category_id: fantasyCategory.id,
      isbn: '9780553103540',
      publication_date: '1996-08-06',
      price: 24.99
    },
    {
      title: 'The Hobbit',
      author_id: authors.find(a => a.author === 'J.R.R. Tolkien').id,
      category_id: fantasyCategory.id,
      isbn: '9780618968633',
      publication_date: '1937-09-21',
      price: 15.99
    }
  ];

  await Book.bulkCreate(booksData);
}

export async function down(queryInterface, Sequelize) {
  const { book_model: Book } = connection;
  await Book.destroy({ where: {} });
}
