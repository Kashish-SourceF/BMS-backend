'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('authors', [
    { author: 'J.K. Rowling' },
    { author: 'George R.R. Martin' },
    { author: 'J.R.R. Tolkien' }
  ], {});
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete('authors', null, {});
}
