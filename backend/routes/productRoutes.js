const express = require('express');
const { body } = require('express-validator');
const {
  getProducts,
  getProduct,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
  getAdminProducts,
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name required'),
  body('price').isFloat({ min: 0 }).withMessage('Valid price required'),
  body('category').notEmpty().withMessage('Category required'),
  body('stock').isInt({ min: 0 }).withMessage('Valid stock quantity required'),
];

// Public routes
router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/admin/all', protect, adminOnly, getAdminProducts);
router.get('/:id', getProduct);

// Admin routes
router.post('/', protect, adminOnly, productValidation, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
