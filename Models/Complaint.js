
const mongoose = require('mongoose');
const complaintSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      default: null, // Agar kisi specific order se related ho
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'in-review', 'resolved'],
      default: 'pending',
    },
    reply: {
      message: {
        type: String,
        trim: true,
        default: '',
      },
      repliedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null,
      },
      repliedAt: {
        type: Date,
        default: null,
      },
    },
  },
);

const Complaint = mongoose.model('Complaint', complaintSchema);
module.exports=Complaint;