const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authMiddleware');
const { createBooking, getBookings } = require('../controllers/bookingsController');

// POST booking → protected
router.post('/', authenticate, createBooking);

// GET bookings → protected
router.get('/', authenticate, getBookings);

module.exports = router;
