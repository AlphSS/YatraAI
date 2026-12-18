const { geocode, getDirections } = require('../services/googleMapsService');
const { asyncHandler } = require('../middleware/errorMiddleware');

const geocodeAddress = asyncHandler(async (req, res) => {
  const { address } = req.query;
  if (!address) {
    return res.status(400).json({ success: false, message: 'Address is required' });
  }

  const result = await geocode(address);
  if (!result.success) {
    return res.status(400).json({ success: false, message: result.message });
  }
  res.json({ success: true, ...result });
});

const getRouteDirections = asyncHandler(async (req, res) => {
  const { origin, destination, mode = 'driving' } = req.query;
  if (!origin || !destination) {
    return res.status(400).json({ success: false, message: 'Origin and destination are required' });
  }

  const result = await getDirections(origin, destination, mode);
  if (!result.success) {
    return res.status(400).json({ success: false, message: result.message });
  }
  res.json({ success: true, ...result });
});

module.exports = { geocodeAddress, getRouteDirections };
