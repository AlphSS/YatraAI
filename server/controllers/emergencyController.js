const { sendEmergencySMS } = require('../services/twilioService');
const TrustedContact = require('../models/TrustedContact');
const { asyncHandler } = require('../middleware/errorMiddleware');

const sendSOS = asyncHandler(async (req, res) => {
  const { latitude, longitude, destination, message: customMessage } = req.body;

  const contacts = await TrustedContact.find({ userId: req.user._id });
  if (contacts.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No trusted contacts configured. Please add at least one trusted contact in the Trusted Contacts tab before triggering SOS.',
    });
  }

  const result = await sendEmergencySMS({
    contacts,
    userName: req.user.name,
    latitude,
    longitude,
    destination,
    customMessage,
  });

  if (!result.success) {
    // Delivery failure is a known outcome, not a server crash — return 200 with error details
    return res.status(200).json({
      success: false,
      message: result.message,
      results: result.results || [],
      hint: result.results?.some(r => r.code === 572002 || r.code === '572002')
        ? 'Twilio Trial accounts can only send SMS to verified numbers. Go to console.twilio.com → Verified Caller IDs to add recipient numbers.'
        : undefined,
    });
  }

  res.json({
    success: true,
    message: result.message,
    simulated: result.simulated || false,
    results: result.results,
    timestamp: result.timestamp,
  });
});

module.exports = { sendSOS };
