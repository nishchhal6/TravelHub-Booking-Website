const express = require('express');
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Travel = require('../models/Travel');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { sendBookingConfirmation } = require('../utils/emailService');

const router = express.Router();

// Create booking
router.post('/create', auth, [
  body('travelId').notEmpty().withMessage('Travel ID is required'),
  body('passengers').isArray({ min: 1 }).withMessage('At least one passenger is required'),
  body('travelClass').notEmpty().withMessage('Travel class is required'),
  body('seats').isArray().withMessage('Seats must be an array')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { travelId, passengers, travelClass, seats } = req.body;

    // Find travel
    const travel = await Travel.findById(travelId);
    if (!travel) {
      return res.status(404).json({
        success: false,
        message: 'Travel not found'
      });
    }

    // Check seat availability
    const availableSeats = travel.seatAvailability[travelClass] || 0;
    if (availableSeats < passengers.length) {
      return res.status(400).json({
        success: false,
        message: 'Not enough seats available'
      });
    }

    // Calculate pricing
    const basePrice = travel.pricing.classes[travelClass] || travel.pricing.base;
    const totalBasePrice = basePrice * passengers.length;
    const taxes = Math.round(totalBasePrice * 0.1);
    const totalPrice = totalBasePrice + taxes;

    // Create booking
    const booking = new Booking({
      user: req.userId,
      travel: travelId,
      passengers,
      travelClass,
      seats,
      pricing: {
        basePrice: totalBasePrice,
        taxes,
        totalPrice
      },
      travelDate: travel.departure.date,
      status: 'pending'
    });

    await booking.save();

    // Update user's bookings
    await User.findByIdAndUpdate(req.userId, {
      $push: { bookings: booking._id }
    });

    // Update seat availability
    await Travel.findByIdAndUpdate(travelId, {
      $inc: { [`seatAvailability.${travelClass}`]: -passengers.length }
    });

    // Populate booking details
    await booking.populate(['travel', 'user']);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking
    });
  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during booking creation'
    });
  }
});

// Get user bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    const query = { user: req.userId };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('travel')
      .sort({ bookingDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      bookings,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get booking by ID
router.get('/:bookingId', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      bookingId: req.params.bookingId,
      user: req.userId
    }).populate(['travel', 'user']);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Cancel booking
router.put('/:bookingId/cancel', auth, [
  body('reason').optional().isLength({ max: 500 }).withMessage('Reason cannot exceed 500 characters')
], async (req, res) => {
  try {
    const { reason } = req.body;
    
    const booking = await Booking.findOne({
      bookingId: req.params.bookingId,
      user: req.userId
    }).populate('travel');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled'
      });
    }

    // Check if cancellation is allowed (e.g., not within 2 hours of departure)
    const now = new Date();
    const departureTime = new Date(booking.travel.departure.date);
    const timeDiff = departureTime.getTime() - now.getTime();
    const hoursDiff = timeDiff / (1000 * 3600);

    if (hoursDiff < 2) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel booking within 2 hours of departure'
      });
    }

    // Calculate refund amount (90% of total price)
    const refundAmount = Math.round(booking.pricing.totalPrice * 0.9);

    // Update booking
    booking.status = 'cancelled';
    booking.cancellation = {
      isCancelled: true,
      cancelledAt: new Date(),
      reason: reason || 'User requested cancellation',
      refundAmount,
      refundStatus: 'pending'
    };

    await booking.save();

    // Restore seat availability
    await Travel.findByIdAndUpdate(booking.travel._id, {
      $inc: { [`seatAvailability.${booking.travelClass}`]: booking.passengers.length }
    });

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      booking,
      refundAmount
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during cancellation'
    });
  }
});

module.exports = router;