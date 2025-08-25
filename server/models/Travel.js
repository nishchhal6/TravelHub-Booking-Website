const mongoose = require('mongoose');

const travelSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['flight', 'train', 'bus']
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  from: {
    city: { type: String, required: true },
    code: { type: String, required: true },
    state: { type: String, required: true }
  },
  to: {
    city: { type: String, required: true },
    code: { type: String, required: true },
    state: { type: String, required: true }
  },
  departure: {
    time: { type: String, required: true },
    date: { type: Date, required: true }
  },
  arrival: {
    time: { type: String, required: true },
    date: { type: Date, required: true }
  },
  duration: {
    type: String,
    required: true
  },
  pricing: {
    base: { type: Number, required: true },
    classes: {
      // For flights
      economy: { type: Number },
      premium: { type: Number },
      business: { type: Number },
      first: { type: Number },
      
      // For trains
      general: { type: Number },
      sleeper: { type: Number },
      '3ac': { type: Number },
      '2ac': { type: Number },
      '1ac': { type: Number },
      
      // For buses
      ordinary: { type: Number },
      ac: { type: Number },
      sleeper_bus: { type: Number },
      volvo: { type: Number }
    }
  },
  seatAvailability: {
    // For flights
    economy: { type: Number, default: 0 },
    premium: { type: Number, default: 0 },
    business: { type: Number, default: 0 },
    first: { type: Number, default: 0 },
    
    // For trains
    general: { type: Number, default: 0 },
    sleeper: { type: Number, default: 0 },
    '3ac': { type: Number, default: 0 },
    '2ac': { type: Number, default: 0 },
    '1ac': { type: Number, default: 0 },
    
    // For buses
    ordinary: { type: Number, default: 0 },
    ac: { type: Number, default: 0 },
    sleeper_bus: { type: Number, default: 0 },
    volvo: { type: Number, default: 0 }
  },
  amenities: [String],
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 4.0
  },
  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, min: 1, max: 5 },
    comment: String,
    date: { type: Date, default: Date.now }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  operatingDays: {
    type: [String],
    enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    default: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  }
}, {
  timestamps: true
});

// Index for efficient searching
travelSchema.index({ 'from.city': 1, 'to.city': 1, 'departure.date': 1, type: 1 });
travelSchema.index({ type: 1, isActive: 1 });

module.exports = mongoose.model('Travel', travelSchema);