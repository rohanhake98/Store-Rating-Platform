const { Store, Rating, User, sequelize } = require('../models');

const getOwnerDashboard = async (req, res) => {
  try {
    const owner_id = req.user.id;

    const store = await Store.findOne({
      where: { owner_id },
      attributes: {
        include: [
          [
            sequelize.literal(`(
              SELECT AVG(rating)
              FROM ratings AS r
              WHERE r.store_id = Store.id
            )`),
            'averageRating',
          ],
        ],
      },
    });

    if (!store) {
      return res.status(404).json({ success: false, message: 'Store not found for this owner' });
    }

    const ratings = await Rating.findAll({
      where: { store_id: store.id },
      include: [
        {
          model: User,
          attributes: ['name', 'email', 'address'],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    res.json({
      success: true,
      data: {
        store,
        ratings,
      },
      message: 'Store owner dashboard fetched successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = {
  getOwnerDashboard,
};
