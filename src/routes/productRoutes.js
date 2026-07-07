const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
  .get(getProducts)
  .post(protect, upload.single('image'), createProduct);

router.route('/:id')
  .put(protect, upload.single('image'), updateProduct)
  .delete(protect, deleteProduct);

// SEO-friendly slug route
router.get('/slug/:slug', getProductBySlug);

module.exports = router;
