const express = require('express');
const authRoutes = require('./authRoutes');
const bookingRoutes = require('./bookingRoutes');
const listingRoutes = require('./listingRoutes');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Airbnb Clone API is running' });
});

router.use('/auth', authRoutes);
router.use('/bookings', bookingRoutes);
router.use('/listings', listingRoutes);

module.exports = router;
