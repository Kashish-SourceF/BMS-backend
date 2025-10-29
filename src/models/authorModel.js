export default (sequelize, DataTypes) => {
  const Author = sequelize.define('authors', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    author: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  }, {
    timestamps: false,            // Disable createdAt and updatedAt
  });
  return Author;
};
