const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  travel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Travel',
    required: true
  },
  passengers: [{
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    seatNumber: String,
    idType: String,
    idNumber: String
  }],
  travelClass: {
    type: String,
    required: true
  },
  seats: [String],
  pricing: {
    basePrice: { type: Number, required: true },
    taxes: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    currency: { type: String, default: 'INR' }
  },
  payment: {
    method: { type: String, enum: ['card', 'upi', 'wallet', 'netbanking'] },
    transactionId: String,
    paymentId: String,
    status: { 
      type: String, 
      enum: ['pending', 'completed', 'failed', 'refunded'], 
      default: 'pending' 
    },
    paidAt: Date
  },
  status: {
    type: String,
    enum: ['confirmed', 'pending', 'cancelled', 'completed'],
    default: 'pending'
  },
  bookingDate: {
    type: Date,
    default: Date.now
  },
  travelDate: {
    type: Date,
    required: true
  },
  cancellation: {
    isCancelled: { type: Boolean, default: false },
    cancelledAt: Date,
    reason: String,
    refundAmount: Number,
    refundStatus: { 
      type: String, 
      enum: ['pending', 'processed', 'failed'], 
      default: 'pending' 
    }
  },
  notifications: {
    emailSent: { type: Boolean, default: false },
    smsSent: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

// Generate booking ID before saving
bookingSchema.pre('save', function(next) {
  if (!this.bookingId) {
    this.bookingId = 'TH' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
  }
  next();
});

// Index for efficient querying
bookingSchema.index({ user: 1, bookingDate: -1 });
bookingSchema.index({ bookingId: 1 });
bookingSchema.index({ status: 1, travelDate: 1 });

module.exports = mongoose.model('Booking', bookingSchema);