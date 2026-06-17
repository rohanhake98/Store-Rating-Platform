const { body } = require('express-validator');

const createUserValidator = [
  body('name')
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters'),
  body('email').isEmail().withMessage('Must be a valid email address'),
  body('address').isLength({ max: 400 }).withMessage('Address must not exceed 400 characters'),
  body('password')
    .isLength({ min: 8, max: 16 })
    .withMessage('Password must be 8-16 characters')
    .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*])/)
    .withMessage('Password must contain at least one uppercase letter and one special character'),
  body('role').isIn(['admin', 'normal_user', 'store_owner']).withMessage('Invalid role'),
];

const createStoreValidator = [
  body('name')
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters'),
  body('email').isEmail().withMessage('Must be a valid email address'),
  body('address').isLength({ max: 400 }).withMessage('Address must not exceed 400 characters'),
  body('owner_id').isInt().withMessage('Owner ID must be an integer'),
];

module.exports = {
  createUserValidator,
  createStoreValidator,
};
