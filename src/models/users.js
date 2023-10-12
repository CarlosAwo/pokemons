module.exports = (sequelize, DataTypes) => {
  return sequelize.define('User', {
  // Model attributes are defined here
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { len: [1, 45], notNull: true, notEmpty: true }
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notNull: true, notEmpty: true }
  }

  }, { timestamps: true });
}