const { getWeatherByCoordinates, getWeatherByCity } = require('../services/weatherService');
const { asyncHandler } = require('../middleware/errorMiddleware');

const getWeather = asyncHandler(async (req, res) => {
  const { lat, lng, city } = req.query;
  let result;

  if (lat && lng) {
    result = await getWeatherByCoordinates(parseFloat(lat), parseFloat(lng));
  } else if (city) {
    result = await getWeatherByCity(city);
  } else {
    return res.status(400).json({ success: false, message: 'City or lat/lng coordinates required' });
  }

  if (!result.success) {
    return res.status(400).json({ success: false, message: result.message || 'Weather lookup failed' });
  }

  res.json({ success: true, weather: result });
});

module.exports = { getWeather };
