const { searchNearbyPlaces, searchPlacesByText, geocode } = require('../services/googleMapsService');
const { enrichPlacesList } = require('../services/placeImageService');
const { asyncHandler } = require('../middleware/errorMiddleware');

const typeMap = {
  hotels: 'lodging',
  restaurants: 'restaurant',
  attractions: 'tourist_attraction',
  hospitals: 'hospital',
  police: 'police',
  pharmacies: 'pharmacy',
  fuel: 'gas_station',
  shopping: 'shopping_mall',
};

// Generic nearby search handler
const searchNearby = asyncHandler(async (req, res) => {
  const { lat, lng, radius = 5000, keyword } = req.query;
  const placeType = req.params.type || req.query.type;

  if (!lat || !lng) {
    return res.status(400).json({ success: false, message: 'Latitude and longitude are required' });
  }

  const googleType = typeMap[placeType] || placeType;
  const result = await searchNearbyPlaces(parseFloat(lat), parseFloat(lng), googleType, parseInt(radius), keyword || '');

  if (!result.success && result.places.length === 0) {
    return res.status(400).json({ success: false, message: result.message || 'Search failed' });
  }

  let places = result.places || [];
  try {
    places = await enrichPlacesList(places, keyword || '', placeType || 'attraction');
  } catch (e) {}

  res.json({ success: true, places });
});

// Text search
const searchByText = asyncHandler(async (req, res) => {
  const { query, lat, lng } = req.query;

  if (!query) {
    return res.status(400).json({ success: false, message: 'Search query is required' });
  }

  const result = await searchPlacesByText(query, lat ? parseFloat(lat) : null, lng ? parseFloat(lng) : null);
  let places = result.places || [];
  try {
    places = await enrichPlacesList(places, query, 'attraction');
  } catch (e) {}

  res.json({ success: true, places });
});

// Hotels near destination
const searchHotels = asyncHandler(async (req, res) => {
  const { destination, lat, lng, radius = 10000, keyword } = req.query;

  let latitude = lat ? parseFloat(lat) : null;
  let longitude = lng ? parseFloat(lng) : null;

  if (!latitude || !longitude) {
    if (!destination) {
      return res.status(400).json({ success: false, message: 'Destination or coordinates required' });
    }
    const geo = await geocode(destination);
    if (!geo.success) {
      return res.status(400).json({ success: false, message: 'Could not find destination location' });
    }
    latitude = geo.location.lat;
    longitude = geo.location.lng;
  }

  const result = await searchNearbyPlaces(latitude, longitude, 'lodging', parseInt(radius), keyword || '');
  let places = result.places || [];
  try {
    places = await enrichPlacesList(places, destination || keyword || '', 'hotel');
  } catch (e) {}

  res.json({ success: true, places, location: { lat: latitude, lng: longitude } });
});

// Restaurants
const searchRestaurants = asyncHandler(async (req, res) => {
  const { destination, lat, lng, radius = 5000, cuisine } = req.query;

  let latitude = lat ? parseFloat(lat) : null;
  let longitude = lng ? parseFloat(lng) : null;

  if (!latitude || !longitude) {
    if (!destination) {
      return res.status(400).json({ success: false, message: 'Destination or coordinates required' });
    }
    const geo = await geocode(destination);
    if (!geo.success) {
      return res.status(400).json({ success: false, message: 'Could not find destination location' });
    }
    latitude = geo.location.lat;
    longitude = geo.location.lng;
  }

  const result = await searchNearbyPlaces(latitude, longitude, 'restaurant', parseInt(radius), cuisine || '');
  let places = result.places || [];
  try {
    places = await enrichPlacesList(places, destination || cuisine || '', 'restaurant');
  } catch (e) {}

  res.json({ success: true, places, location: { lat: latitude, lng: longitude } });
});

// Attractions
const searchAttractions = asyncHandler(async (req, res) => {
  const { destination, lat, lng, radius = 15000 } = req.query;

  let latitude = lat ? parseFloat(lat) : null;
  let longitude = lng ? parseFloat(lng) : null;

  if (!latitude || !longitude) {
    if (!destination) {
      return res.status(400).json({ success: false, message: 'Destination or coordinates required' });
    }
    const geo = await geocode(destination);
    if (!geo.success) {
      return res.status(400).json({ success: false, message: 'Could not find destination location' });
    }
    latitude = geo.location.lat;
    longitude = geo.location.lng;
  }

  const result = await searchNearbyPlaces(latitude, longitude, 'tourist_attraction', parseInt(radius));
  let places = result.places || [];
  try {
    places = await enrichPlacesList(places, destination || '', 'attraction');
  } catch (e) {}

  res.json({ success: true, places, location: { lat: latitude, lng: longitude } });
});

// Hospitals
const searchHospitals = asyncHandler(async (req, res) => {
  const { lat, lng, radius = 10000 } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ success: false, message: 'Location coordinates are required' });
  }

  const result = await searchNearbyPlaces(parseFloat(lat), parseFloat(lng), 'hospital', parseInt(radius));
  res.json({ success: true, places: result.places || [] });
});

// Police stations
const searchPolice = asyncHandler(async (req, res) => {
  const { lat, lng, radius = 10000 } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ success: false, message: 'Location coordinates are required' });
  }

  const result = await searchNearbyPlaces(parseFloat(lat), parseFloat(lng), 'police', parseInt(radius));
  res.json({ success: true, places: result.places || [] });
});

// Pharmacies
const searchPharmacies = asyncHandler(async (req, res) => {
  const { lat, lng, radius = 5000 } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ success: false, message: 'Location coordinates are required' });
  }

  const result = await searchNearbyPlaces(parseFloat(lat), parseFloat(lng), 'pharmacy', parseInt(radius));
  res.json({ success: true, places: result.places || [] });
});

module.exports = {
  searchNearby, searchByText, searchHotels, searchRestaurants,
  searchAttractions, searchHospitals, searchPolice, searchPharmacies,
};
