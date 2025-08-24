const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db_config');

module.exports = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
      notEmpty: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  role : {
    type : DataTypes.INTEGER,
    allowNull : false,
    defaultValue : 2,
    validate : {
      isIn : [[1,2]]
    }
    
  }
}, {
  tableName: 'users',
  timestamps: true
});