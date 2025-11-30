const { default: mongoose } = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String
    },
    sku: {
      type: String
    },
    description: {
      type: String
    },
    price: {
      type: Number
    },
    discount: {
      type: Number
    },
    brand: {
      type: String
    },
    modelNumber: {
      type: String
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"CategroyData"
    },
    subCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"SubCategroyData"
    },
    stock: {
      type: Number
    },
    batchNumber: {
      type: String
    },
    expiryDate: {
      type: Date
    },
    images: {
      type: [String]
    },
    manufacturer: {
      type: String
    },
    dimensions: {
      type: String
    },
    warranty: {
      type: String
    },
    shippingInfo: {
      type: String
    },
    technicalDetails: {
      type: Object
    },
    isAvailable: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

const ProductData = mongoose.model('ProductData', productSchema);
module.exports = ProductData;
