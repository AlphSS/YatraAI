const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const trainService = require('../services/trainService');
const { asyncHandler } = require('../middleware/errorMiddleware');

router.use(protect);

router.get('/search', asyncHandler(async (req, res) => {
  const { from, to, date, passengers } = req.query;
  if (!from || !to) {
    return res.status(400).json({ success: false, message: 'Origin and destination are required' });
  }
  const results = await trainService.search({ from, to, date, passengers });
  res.json(results);
}));

module.exports = router;
