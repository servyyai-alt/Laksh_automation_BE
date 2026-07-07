const Enquiry = require('../models/Enquiry');
const Product = require('../models/Product');
const { sendEnquiryEmail } = require('../utils/mailer');
const { validationResult } = require('express-validator');

// @desc    Submit a new enquiry
// @route   POST /api/enquiries
// @access  Public
const submitEnquiry = async (req, res, next) => {
  // Validate request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { name, mobileNumber, city, productRequired, message } = req.body;

  try {
    const enquiry = await Enquiry.create({
      name,
      mobileNumber,
      city,
      productRequired,
      message
    });

    // Fire-and-forget or await email sending?
    // Awaiting ensures we know if it succeeded, but we should wrap in try-catch so it doesn't crash the client response.
    try {
      await sendEnquiryEmail(enquiry);
    } catch (mailError) {
      console.error('Enquiry saved but email sending failed:', mailError.message);
      // We don't fail the entire HTTP request since the enquiry was successfully stored in the database.
    }

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: enquiry
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all enquiries
// @route   GET /api/enquiries
// @access  Private (Admin)
const getEnquiries = async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an enquiry
// @route   DELETE /api/enquiries/:id
// @access  Private (Admin)
const deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      res.status(404);
      throw new Error('Enquiry not found');
    }

    await Enquiry.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Enquiry removed'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update enquiry status
// @route   PUT /api/enquiries/:id/status
// @access  Private (Admin)
const updateEnquiryStatus = async (req, res, next) => {
  const { status } = req.body;

  try {
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      res.status(404);
      throw new Error('Enquiry not found');
    }

    if (!['Pending', 'Contacted', 'Resolved'].includes(status)) {
      res.status(400);
      throw new Error('Invalid status value');
    }

    enquiry.status = status;
    const updatedEnquiry = await enquiry.save();

    res.json({
      success: true,
      data: updatedEnquiry
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private (Admin)
const getDashboardStats = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalEnquiries = await Enquiry.countDocuments();
    
    const pendingEnquiries = await Enquiry.countDocuments({ status: 'Pending' });
    const contactedEnquiries = await Enquiry.countDocuments({ status: 'Contacted' });
    const resolvedEnquiries = await Enquiry.countDocuments({ status: 'Resolved' });

    // Get recent 5 enquiries
    const recentEnquiries = await Enquiry.find({})
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalProducts,
      totalEnquiries,
      statusBreakdown: {
        pending: pendingEnquiries,
        contacted: contactedEnquiries,
        resolved: resolvedEnquiries
      },
      recentEnquiries
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitEnquiry,
  getEnquiries,
  deleteEnquiry,
  updateEnquiryStatus,
  getDashboardStats
};
