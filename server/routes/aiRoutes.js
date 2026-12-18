const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { generateTrip, chat, getHiddenGems, getChatHistory, getChatSessions } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const aiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'AI request limit reached. Please try again in an hour.' },
});

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { success: false, message: 'Too many chat messages. Please slow down.' },
});

router.use(protect);

router.post('/generate-trip', aiLimiter, generateTrip);
router.post('/chat', chatLimiter, chat);
router.post('/hidden-gems', aiLimiter, getHiddenGems);
router.get('/sessions', getChatSessions);
router.get('/chat/:sessionId', getChatHistory);

module.exports = router;
