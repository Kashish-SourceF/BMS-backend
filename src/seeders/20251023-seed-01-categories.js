// src/seeders/20251023-seed-categories.mjs
'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('categories', [
    { genre: 'Fantasy' },
    { genre: 'Science Fiction' },
    { genre: 'Mystery' }
  ], {});
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete('categories', null, {});
}
