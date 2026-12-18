const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { sendSOS } = require('../controllers/emergencyController');
const { protect } = require('../middleware/authMiddleware');

const sosLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'SOS rate limit reached. For immediate emergencies, call local police/ambulance.' },
});

router.use(protect);
router.post('/send-sos', sosLimiter, sendSOS);

module.exports = router;
