
const mongoose = require('mongoose');
const MedicineSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    expiryDate: {
      type: Date,
    },
    retailer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
);
const Medicine = mongoose.model('Medicine', MedicineSchema);
module.exports=Medicine;