const axios = require('axios');

const weatherCodes = {
  0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Fog', 48: 'Depositing rime fog', 51: 'Light drizzle', 53: 'Moderate drizzle',
  55: 'Dense drizzle', 61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
  71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow', 80: 'Slight rain showers',
  81: 'Moderate rain showers', 82: 'Violent rain showers', 95: 'Thunderstorm',
};

const getWeatherByCoordinates = async (lat, lng) => {
  try {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: lat,
        longitude: lng,
        current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation',
        daily: 'temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max',
        timezone: 'auto',
      },
      timeout: 10000,
    });

    const current = response.data.current;
    const daily = response.data.daily;

    let locationName = 'Current Location';
    try {
      const rev = await axios.get('https://nominatim.openstreetmap.org/reverse', {
        params: { lat, lon: lng, format: 'json' },
        headers: { 'User-Agent': 'YatraAI-TripPlanner/1.0' },
        timeout: 4000,
      });
      const addr = rev.data?.address;
      if (addr) {
        locationName = addr.city || addr.town || addr.village || addr.suburb || addr.state_district || addr.state || 'Current Location';
      }
    } catch (e) {}

    return {
      success: true,
      location: { name: locationName, lat, lng },
      current: {
        temperature: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        windspeed: Math.round(current.wind_speed_10m),
        precipitation: current.precipitation,
        description: weatherCodes[current.weather_code] || 'Clear',
        weatherCode: current.weather_code,
      },
      forecast: (daily.time || []).slice(0, 5).map((date, i) => ({
        date,
        maxTemp: Math.round(daily.temperature_2m_max[i]),
        minTemp: Math.round(daily.temperature_2m_min[i]),
        precipitationProb: daily.precipitation_probability_max ? daily.precipitation_probability_max[i] : 0,
        description: weatherCodes[daily.weather_code[i]] || 'Clear',
        weatherCode: daily.weather_code[i],
      })),
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const getWeatherByCity = async (city) => {
  try {
    const cleanCity = city.trim();
    const searchTarget = cleanCity.toLowerCase() === 'goa' ? 'Goa, India' : cleanCity;

    const geo = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: { name: searchTarget, count: 10, language: 'en', format: 'json' },
      timeout: 10000,
    });

    let results = geo.data.results || [];
    let match = results.find(r => r.country_code === 'IN') || results[0];

    if (!match) {
      const geoFallback = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
        params: { name: `${cleanCity}, India`, count: 3, language: 'en', format: 'json' },
        timeout: 10000,
      });
      match = (geoFallback.data.results || []).find(r => r.country_code === 'IN') || geoFallback.data?.results?.[0];
    }

    if (!match) {
      return { success: false, message: 'City not found' };
    }

    const { latitude, longitude, name, country } = match;
    const weather = await getWeatherByCoordinates(latitude, longitude);
    if (weather.success) {
      weather.location = { name, country, lat: latitude, lng: longitude };
    }
    return weather;
  } catch (error) {
    return { success: false, message: error.message };
  }
};

module.exports = { getWeatherByCoordinates, getWeatherByCity };
