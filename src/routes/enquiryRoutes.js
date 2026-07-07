const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const {
  submitEnquiry,
  getEnquiries,
  deleteEnquiry,
  updateEnquiryStatus,
  getDashboardStats
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/authMiddleware');

// Route for getting dashboard stats (placed before /:id to prevent parameter conflict)
router.get('/dashboard/stats', protect, getDashboardStats);

router.route('/')
  .get(protect, getEnquiries)
  .post(
    [
      body('name').trim().notEmpty().withMessage('Name is required'),
      body('mobileNumber')
        .trim()
        .notEmpty()
        .withMessage('Mobile number is required')
        .isLength({ min: 10, max: 15 })
        .withMessage('Please enter a valid mobile number (10-15 digits)'),
      body('city').trim().notEmpty().withMessage('City is required'),
      body('productRequired').trim().notEmpty().withMessage('Product required is specified')
    ],
    submitEnquiry
  );

router.route('/:id')
  .delete(protect, deleteEnquiry);

router.route('/:id/status')
  .put(protect, updateEnquiryStatus);

module.exports = router;
