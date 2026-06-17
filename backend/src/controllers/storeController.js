const { Store, Rating, sequelize } = require('../models');
const { Op } = require('sequelize');
const { validationResult } = require('express-validator');

const getStores = async (req, res) => {
  try {
    const { name, address, page = 1, limit = 10 } = req.query;
    const where = {};

    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };

    const offset = (page - 1) * limit;

    const stores = await Store.findAndCountAll({
      where,
      attributes: {
        include: [
          [
            sequelize.literal(`(
              SELECT AVG(rating)
              FROM ratings AS r
              WHERE r.store_id = Store.id
            )`),
            'overallRating',
          ],
          [
            sequelize.literal(`(
              SELECT rating
              FROM ratings AS r
              WHERE r.store_id = Store.id AND r.user_id = ${req.user.id}
            )`),
            'userRating',
          ],
        ],
      },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['name', 'ASC']],
    });

    res.json({
      success: true,
      data: {
        stores: stores.rows,
        total: stores.count,
        pages: Math.ceil(stores.count / limit),
      },
      message: 'Stores fetched successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const submitRating = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { id: store_id } = req.params;
    const { rating } = req.body;
    const user_id = req.user.id;

    const store = await Store.findByPk(store_id);
    if (!store) {
      return res.status(404).json({ success: false, message: 'Store not found' });
    }

    const [userRating, created] = await Rating.findOrCreate({
      where: { user_id, store_id },
      defaults: { rating },
    });

    if (!created) {
      userRating.rating = rating;
      await userRating.save();
    }

    res.json({
      success: true,
      data: userRating,
      message: created ? 'Rating submitted' : 'Rating updated',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = {
  getStores,
  submitRating,
};
