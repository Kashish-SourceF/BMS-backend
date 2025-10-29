// src/config/connection.js
import { Sequelize, DataTypes } from 'sequelize';
import dotenv from 'dotenv';
import authorModel from '../models/authorModel.js';
import categoryModel from '../models/categoryModel.js';
import bookModel from '../models/bookModel.js';

dotenv.config();

class Database {
  static instance = null;

  constructor() {
    if (Database.instance) return Database.instance;

    // Initialize Sequelize (only once)
    this.sequelize = new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASS,
      {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        port: process.env.DB_PORT,
        logging: process.env.DB_LOGGING === 'true',
    
      }
    );

    // Initialize Models
    this.models = {
      author_model: authorModel(this.sequelize, DataTypes),
      category_model: categoryModel(this.sequelize, DataTypes),
      book_model: bookModel(this.sequelize, DataTypes),
    };

    // Define Relationships
    this.#defineAssociations();

    Database.instance = this;
  }

  // Associations setup (private method)
  #defineAssociations() {
    const { author_model, book_model, category_model } = this.models;

    // Author → Books
    author_model.hasMany(book_model, {
      foreignKey: 'author_id',
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
    book_model.belongsTo(author_model, {
      foreignKey: 'author_id',
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });

    // Category → Books
    category_model.hasMany(book_model, {
      foreignKey: 'category_id',
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
    book_model.belongsTo(category_model, {
      foreignKey: 'category_id',
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
  }

  // Singleton access method
  static getInstance() {
    if (!Database.instance) {
      new Database();
    }
    return Database.instance;
  }

}
// Export connection object (same shape as before)
const db = Database.getInstance();
const connection = {
  Sequelize,
  sequelize: db.sequelize,
  DataTypes,
  ...db.models,
};

export default connection;
