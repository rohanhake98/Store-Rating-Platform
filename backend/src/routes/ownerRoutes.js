const express = require('express');
const router = express.Router();
const { getOwnerDashboard } = require('../controllers/ownerController');
const { auth, authorize } = require('../middleware/authMiddleware');

// All routes here require store_owner role
router.use(auth, authorize('store_owner'));

router.get('/dashboard', getOwnerDashboard);

module.exports = router;
