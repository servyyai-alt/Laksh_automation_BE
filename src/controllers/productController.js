const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');

// Custom Slug Generator
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // remove non-alphanumeric characters
    .replace(/\s+/g, '-')         // replace spaces with hyphens
    .replace(/-+/g, '-');         // remove duplicate hyphens
};

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Get product by slug
// @route   GET /api/products/:slug
// @access  Public
const getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private (Admin)
const createProduct = async (req, res, next) => {
  try {
    const { name, description, category, features, specifications } = req.body;

    if (!name || !description) {
      res.status(400);
      throw new Error('Please add a product name and description');
    }

    const slug = generateSlug(name);

    // Check duplicate slug
    const slugExists = await Product.findOne({ slug });
    if (slugExists) {
      res.status(400);
      throw new Error('A product with this name (or slug) already exists');
    }

    // Parse features and specifications if passed as strings
    let parsedFeatures = [];
    if (features) {
      parsedFeatures = typeof features === 'string' ? JSON.parse(features) : features;
    }

    let parsedSpecs = {};
    if (specifications) {
      parsedSpecs = typeof specifications === 'string' ? JSON.parse(specifications) : specifications;
    }

    let imagePath = '';
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const product = await Product.create({
      name,
      slug,
      description,
      category: category || 'Water Level Controllers',
      features: parsedFeatures,
      specifications: parsedSpecs,
      image: imagePath
    });

    res.status(201).json({
      success: true,
      data: product
    });
  } catch (error) {
    // If there was an upload error, delete the uploaded file
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file on controller error:', err);
      });
    }
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Admin)
const updateProduct = async (req, res, next) => {
  try {
    const { name, description, category, features, specifications } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    if (name) {
      product.name = name;
      product.slug = generateSlug(name);
    }
    if (description) product.description = description;
    if (category) product.category = category;
    
    if (features) {
      product.features = typeof features === 'string' ? JSON.parse(features) : features;
    }
    
    if (specifications) {
      product.specifications = typeof specifications === 'string' ? JSON.parse(specifications) : specifications;
    }

    if (req.file) {
      // Delete old image if it exists
      if (product.image) {
        const oldImagePath = path.join(__dirname, '../..', product.image);
        fs.unlink(oldImagePath, (err) => {
          if (err) console.log('Old image file does not exist or could not be deleted:', oldImagePath);
        });
      }
      product.image = `/uploads/${req.file.filename}`;
    }

    const updatedProduct = await product.save();
    res.json({
      success: true,
      data: updatedProduct
    });
  } catch (error) {
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file on controller error:', err);
      });
    }
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Delete image file from server
    if (product.image) {
      const imagePath = path.join(__dirname, '../..', product.image);
      fs.unlink(imagePath, (err) => {
        if (err) console.log('Image file does not exist or could not be deleted:', imagePath);
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Product removed'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct
};
