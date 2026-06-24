const express = require('express');
const upload = require('../config/multer');
const protect = require('../middleware/authMiddleware');
const {
  createListing,
  getListings,
  getListingById,
} = require('../controllers/listingController');

const router = express.Router();

router.get('/', getListings);
router.get('/:id', getListingById);

router.post(
  '/',
  protect,
  upload.array('images', 5),
  createListing
);

module.exports = router;
