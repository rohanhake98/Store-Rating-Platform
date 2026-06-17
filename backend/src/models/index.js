const sequelize = require('../config/db');
const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

const db = {
  sequelize,
  User,
  Store,
  Rating,
};

module.exports = db;
