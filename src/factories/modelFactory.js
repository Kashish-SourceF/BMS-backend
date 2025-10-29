
import connection from '../config/connection.js';

const ModelFactory = {
  getModel: (modelName) => {
    switch (modelName) {
      case 'book':
        return connection.book_model;
      case 'author':
        return connection.author_model;
      case 'category':
        return connection.category_model;
      default:
        throw new Error(`Model "${modelName}" not found`);
    }
  },

  getSequelize: () => connection.sequelize
};

export default ModelFactory;
