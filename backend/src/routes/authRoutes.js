const express = require('express');
const router = express.Router();
const { signup, login, updatePassword } = require('../controllers/authController');
const { signupValidator, loginValidator, updatePasswordValidator } = require('../validators/authValidator');
const { auth } = require('../middleware/authMiddleware');

router.post('/signup', signupValidator, signup);
router.post('/login', loginValidator, login);
router.put('/update-password', auth, updatePasswordValidator, updatePassword);

module.exports = router;
