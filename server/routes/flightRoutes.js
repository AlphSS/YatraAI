const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const flightService = require('../services/flightService');
const { asyncHandler } = require('../middleware/errorMiddleware');

router.use(protect);

router.get('/search', asyncHandler(async (req, res) => {
  const { from, to, departure, returnDate, passengers, cabin } = req.query;
  if (!from || !to) {
    return res.status(400).json({ success: false, message: 'Origin and destination are required' });
  }
  const results = await flightService.search({ from, to, departure, returnDate, passengers, cabin });
  res.json(results);
}));

module.exports = router;
