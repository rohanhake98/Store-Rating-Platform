const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  createUser,
  createStore,
  getUsers,
  getStores,
  getUserDetails,
} = require('../controllers/adminController');
const { createUserValidator, createStoreValidator } = require('../validators/adminValidator');
const { auth, authorize } = require('../middleware/authMiddleware');

// All routes here require admin role
router.use(auth, authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.post('/users', createUserValidator, createUser);
router.post('/stores', createStoreValidator, createStore);
router.get('/users', getUsers);
router.get('/stores', getStores);
router.get('/users/:id', getUserDetails);

module.exports = router;
