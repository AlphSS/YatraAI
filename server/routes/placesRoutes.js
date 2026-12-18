const express = require('express');
const router = express.Router();
const {
  searchNearby, searchByText, searchHotels, searchRestaurants,
  searchAttractions, searchHospitals, searchPolice, searchPharmacies
} = require('../controllers/placesController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/search', searchByText);
router.get('/hotels', searchHotels);
router.get('/restaurants', searchRestaurants);
router.get('/attractions', searchAttractions);
router.get('/hospitals', searchHospitals);
router.get('/police', searchPolice);
router.get('/pharmacies', searchPharmacies);
router.get('/nearby/:type', searchNearby);

module.exports = router;
