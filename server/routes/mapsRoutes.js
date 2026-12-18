const express = require('express');
const router = express.Router();
const { geocodeAddress, getRouteDirections } = require('../controllers/mapsController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/geocode', geocodeAddress);
router.get('/directions', getRouteDirections);

module.exports = router;
