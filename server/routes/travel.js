const express = require('express');
const { query, validationResult } = require('express-validator');
const Travel = require('../models/Travel');
const moment = require('moment');

const router = express.Router();

// Search travels
router.get('/search', [
  query('from').notEmpty().withMessage('From city is required'),
  query('to').notEmpty().withMessage('To city is required'),
  query('date').isISO8601().withMessage('Valid date is required'),
  query('type').isIn(['flight', 'train', 'bus']).withMessage('Valid travel type is required'),
  query('passengers').optional().isInt({ min: 1, max: 9 }).withMessage('Passengers must be between 1-9'),
  query('class').optional().notEmpty().withMessage('Class cannot be empty')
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

    const { from, to, date, type, passengers = 1, class: travelClass } = req.query;
    
    // Parse the date
    const searchDate = moment(date).startOf('day');
    const endDate = moment(date).endOf('day');

    // Build search query
    const searchQuery = {
      'from.city': new RegExp(from, 'i'),
      'to.city': new RegExp(to, 'i'),
      type,
      'departure.date': {
        $gte: searchDate.toDate(),
        $lte: endDate.toDate()
      },
      isActive: true
    };

    // Add class-specific seat availability filter
    if (travelClass) {
      searchQuery[`seatAvailability.${travelClass}`] = { $gte: parseInt(passengers) };
    }

    const travels = await Travel.find(searchQuery)
      .sort({ 'departure.time': 1 })
      .limit(20);

    // If no exact matches found, generate some sample data
    if (travels.length === 0) {
      const sampleTravels = generateSampleTravels(from, to, date, type, travelClass);
      return res.json({
        success: true,
        count: sampleTravels.length,
        travels: sampleTravels,
        message: 'Sample data generated for demonstration'
      });
    }

    res.json({
      success: true,
      count: travels.length,
      travels
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during search'
    });
  }
});

// Get travel by ID
router.get('/:id', async (req, res) => {
  try {
    const travel = await Travel.findById(req.params.id);
    if (!travel) {
      return res.status(404).json({
        success: false,
        message: 'Travel not found'
      });
    }

    res.json({
      success: true,
      travel
    });
  } catch (error) {
    console.error('Get travel error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get popular routes
router.get('/popular/routes', async (req, res) => {
  try {
    const { type } = req.query;
    
    const matchQuery = type ? { type, isActive: true } : { isActive: true };
    
    const popularRoutes = await Travel.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            from: '$from.city',
            to: '$to.city',
            type: '$type'
          },
          count: { $sum: 1 },
          avgPrice: { $avg: '$pricing.base' },
          minPrice: { $min: '$pricing.base' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      routes: popularRoutes
    });
  } catch (error) {
    console.error('Popular routes error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Helper function to generate sample travel data
function generateSampleTravels(from, to, date, type, travelClass) {
  const companies = {
    flight: ['IndiGo', 'Air India', 'SpiceJet', 'GoAir', 'Vistara'],
    train: ['Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Garib Rath'],
    bus: ['RedBus', 'KSRTC', 'MSRTC', 'Volvo']
  };

  const travels = [];
  const companyList = companies[type] || ['Sample Company'];

  for (let i = 0; i < 6; i++) {
    const departureHour = 6 + (i * 2);
    const departureTime = `${departureHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`;
    
    const durationHours = type === 'flight' ? 1 + Math.random() * 3 : 
                         type === 'train' ? 4 + Math.random() * 16 : 
                         6 + Math.random() * 10;
    
    const arrivalTime = moment(departureTime, 'HH:mm').add(durationHours, 'hours').format('HH:mm');
    
    const basePrice = type === 'flight' ? 3000 : type === 'train' ? 800 : 500;
    const price = basePrice + (Math.random() * basePrice * 0.8);

    travels.push({
      _id: `sample_${i}`,
      type,
      company: companyList[i % companyList.length],
      from: { city: from, code: from.substring(0, 3).toUpperCase(), state: 'Sample State' },
      to: { city: to, code: to.substring(0, 3).toUpperCase(), state: 'Sample State' },
      departure: { time: departureTime, date: new Date(date) },
      arrival: { time: arrivalTime, date: new Date(date) },
      duration: `${Math.floor(durationHours)}h ${Math.floor((durationHours % 1) * 60)}m`,
      pricing: {
        base: Math.round(price),
        classes: {
          [travelClass]: Math.round(price)
        }
      },
      seatAvailability: {
        [travelClass]: Math.floor(Math.random() * 50) + 10
      },
      rating: 3.5 + Math.random() * 1.5,
      isActive: true
    });
  }

  return travels;
}

module.exports = router;