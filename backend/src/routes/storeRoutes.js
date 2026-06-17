const express = require('express');
const router = express.Router();
const { getStores, submitRating } = require('../controllers/storeController');
const { submitRatingValidator } = require('../validators/storeValidator');
const { auth, authorize } = require('../middleware/authMiddleware');

// All routes here require normal_user role
router.use(auth, authorize('normal_user'));

router.get('/', getStores);
router.post('/:id/rating', submitRatingValidator, submitRating);
router.put('/:id/rating', submitRatingValidator, submitRating); // same logic for both

module.exports = router;
