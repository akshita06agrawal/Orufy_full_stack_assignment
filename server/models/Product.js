const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  sellingPrice: {
    type: Number,
    required: true,
  },
  mrp: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  brand: {
    type: String,
    required: true,
  },
  exchangeEligibility: {
    type: String,
    enum: ['Yes', 'No'],
    default: 'Yes',
  },
  description: {
    type: String,
    required: false,
  },
  images: {
    type: [String],
    default: [],
  },
  published: {
    type: Boolean,
    default: true,
  }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
