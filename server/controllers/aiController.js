const { generateTripPlan, chatWithAssistant, generateHiddenGems } = require('../services/geminiService');
const { enrichItineraryWithImages } = require('../services/placeImageService');
const ChatHistory = require('../models/ChatHistory');
const { asyncHandler } = require('../middleware/errorMiddleware');

// @desc Generate AI trip plan
// @route POST /api/ai/generate-trip
const generateTrip = asyncHandler(async (req, res) => {
  const tripData = req.body;

  if (!tripData.source || !tripData.destination) {
    return res.status(400).json({ success: false, message: 'Source and destination are required' });
  }

  const result = await generateTripPlan(tripData);

  if (!result.success) {
    if (result.error === 'quota_exceeded') {
      return res.status(429).json({ success: false, message: result.message });
    }
    if (result.error === 'api_key_invalid') {
      return res.status(500).json({ success: false, message: result.message });
    }
    return res.status(500).json({ success: false, message: result.message || 'Failed to generate trip plan' });
  }

  let itinerary = result.data;
  try {
    itinerary = await enrichItineraryWithImages(itinerary, tripData.destination);
  } catch (imgErr) {
    console.warn('[ImageService] Enrichment warning:', imgErr.message);
  }

  res.json({ success: true, itinerary });
});

// @desc Chat with AI assistant
// @route POST /api/ai/chat
const chat = asyncHandler(async (req, res) => {
  const { message, sessionId, tripContext } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  const currentSessionId = sessionId || require('crypto').randomUUID();

  // Get or create chat history
  let chatHistory = await ChatHistory.findOne({ userId: req.user._id, sessionId: currentSessionId });

  if (!chatHistory) {
    chatHistory = new ChatHistory({
      userId: req.user._id,
      tripId: tripContext?.tripId || null,
      sessionId: currentSessionId,
      messages: [],
    });
  }

  chatHistory.messages.push({ role: 'user', content: message });

  const result = await chatWithAssistant(chatHistory.messages, tripContext);

  if (!result.success) {
    return res.status(500).json({ success: false, message: result.message });
  }

  chatHistory.messages.push({ role: 'assistant', content: result.response });
  await chatHistory.save();

  res.json({
    success: true,
    response: result.response,
    sessionId: currentSessionId,
  });
});

// @desc Generate hidden gems
// @route POST /api/ai/hidden-gems
const getHiddenGems = asyncHandler(async (req, res) => {
  const { destination, interests } = req.body;

  if (!destination) {
    return res.status(400).json({ success: false, message: 'Destination is required' });
  }

  const result = await generateHiddenGems(destination, interests);

  if (!result.success) {
    return res.status(500).json({ success: false, message: result.message });
  }

  res.json({ success: true, gems: result.data });
});

// @desc Get chat history for a session
// @route GET /api/ai/chat/:sessionId
const getChatHistory = asyncHandler(async (req, res) => {
  const { sessionId } = req.params;

  const chatHistory = await ChatHistory.findOne({ userId: req.user._id, sessionId });

  if (!chatHistory) {
    return res.json({ success: true, messages: [], sessionId });
  }

  res.json({ success: true, messages: chatHistory.messages, sessionId });
});

// @desc Get all chat sessions for user
// @route GET /api/ai/sessions
const getChatSessions = asyncHandler(async (req, res) => {
  const sessions = await ChatHistory.find({ userId: req.user._id })
    .select('sessionId tripId createdAt updatedAt')
    .sort({ updatedAt: -1 })
    .limit(20);

  res.json({ success: true, sessions });
});

module.exports = { generateTrip, chat, getHiddenGems, getChatHistory, getChatSessions };
