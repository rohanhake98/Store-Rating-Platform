const { validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const { User, Store, Rating, sequelize } = require('../models');
const { Op } = require('sequelize');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({
      success: true,
      data: { totalUsers, totalStores, totalRatings },
      message: 'Dashboard stats fetched successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const createUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, password, address, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      role,
    });

    res.status(201).json({ success: true, data: user, message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const createStore = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, address, owner_id } = req.body;

    const owner = await User.findByPk(owner_id);
    if (!owner || owner.role !== 'store_owner') {
      return res.status(400).json({ success: false, message: 'Invalid store owner ID' });
    }

    const store = await Store.create({ name, email, address, owner_id });
    res.status(201).json({ success: true, data: store, message: 'Store created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const { name, email, address, role, sort, order, page = 1, limit = 10 } = req.query;
    const where = {};

    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (email) where.email = { [Op.iLike]: `%${email}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };
    if (role) where.role = role;

    const offset = (page - 1) * limit;
    const sortField = sort || 'created_at';
    const sortOrder = order || 'DESC';

    const users = await User.findAndCountAll({
      where,
      order: [[sortField, sortOrder]],
      limit: parseInt(limit),
      offset: parseInt(offset),
      attributes: { exclude: ['password'] },
    });

    res.json({
      success: true,
      data: {
        users: users.rows,
        total: users.count,
        pages: Math.ceil(users.count / limit),
      },
      message: 'Users fetched successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getStores = async (req, res) => {
  try {
    const { name, email, address, sort, order, page = 1, limit = 10 } = req.query;
    const where = {};

    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (email) where.email = { [Op.iLike]: `%${email}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };

    const offset = (page - 1) * limit;
    const sortField = sort || 'created_at';
    const sortOrder = order || 'DESC';

    const stores = await Store.findAndCountAll({
      where,
      include: [
        {
          model: Rating,
          attributes: [],
        },
      ],
      attributes: {
        include: [
          [sequelize.fn('AVG', sequelize.col('Ratings.rating')), 'averageRating'],
        ],
      },
      group: ['Store.id'],
      order: [[sortField, sortOrder]],
      limit: parseInt(limit),
      offset: parseInt(offset),
      subQuery: false,
    });

    res.json({
      success: true,
      data: {
        stores: stores.rows,
        total: stores.count.length, // count with group returns array
        pages: Math.ceil(stores.count.length / limit),
      },
      message: 'Stores fetched successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getUserDetails = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Store,
          include: [{ model: Rating, attributes: [] }],
          attributes: {
            include: [[sequelize.fn('AVG', sequelize.col('Store->Ratings.rating')), 'averageRating']],
          },
        },
      ],
      group: ['User.id', 'Store.id'],
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user, message: 'User details fetched successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = {
  getDashboardStats,
  createUser,
  createStore,
  getUsers,
  getStores,
  getUserDetails,
};
