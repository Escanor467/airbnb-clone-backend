const express = require('express');
const protect = require('../middleware/authMiddleware');
const {
  createBooking,
  getMyBookings,
} = require('../controllers/bookingController');

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/me', protect, getMyBookings);

module.exports = router;
