const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add your name'],
    trim: true
  },
  mobileNumber: {
    type: String,
    required: [true, 'Please add a mobile number'],
    trim: true
  },
  city: {
    type: String,
    required: [true, 'Please add your city'],
    trim: true
  },
  productRequired: {
    type: String,
    required: [true, 'Please specify the product required'],
    trim: true
  },
  message: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Contacted', 'Resolved'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Enquiry', enquirySchema);
