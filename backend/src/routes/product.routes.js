const express = require('express');
const authenticate = require('../middleware/auth');
const { requireAdmin } = require('../middleware/auth');
const { validateProduct } = require('../middleware/validate');
const products = require('../controllers/product.controller');

const router = express.Router();
router.get('/', products.listProducts);
router.get('/:id', products.getProduct);
router.post('/', authenticate, requireAdmin, validateProduct, products.createProduct);
router.put('/:id', authenticate, requireAdmin, validateProduct, products.updateProduct);
router.delete('/:id', authenticate, requireAdmin, products.deleteProduct);
module.exports = router;
