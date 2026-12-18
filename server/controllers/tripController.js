const Trip = require('../models/Trip');
const { asyncHandler } = require('../middleware/errorMiddleware');

// @desc Create a new trip
// @route POST /api/trips
const createTrip = asyncHandler(async (req, res) => {
  const {
    source, destination, startDate, endDate, numberOfDays,
    travelers, budget, currency, travelStyle, interests,
    transportPreference, hotelPreference, foodPreference,
    itinerary, hotels, restaurants, hiddenGems, estimatedCost,
  } = req.body;

  if (!source || !destination || !startDate || !endDate || !budget) {
    return res.status(400).json({ success: false, message: 'Source, destination, dates, and budget are required' });
  }

  const trip = await Trip.create({
    userId: req.user._id,
    source,
    destination,
    startDate: new Date(startDate),
    endDate: new Date(endDate),
    numberOfDays: numberOfDays || 1,
    travelers: travelers || 1,
    budget,
    currency: currency || 'INR',
    travelStyle,
    interests: interests || [],
    transportPreference,
    hotelPreference,
    foodPreference,
    itinerary: itinerary || {},
    hotels: hotels || [],
    restaurants: restaurants || [],
    hiddenGems: hiddenGems || [],
    estimatedCost: estimatedCost || 0,
  });

  res.status(201).json({ success: true, message: 'Trip saved successfully', trip });
});

// @desc Get all trips for user
// @route GET /api/trips
const getTrips = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const trips = await Trip.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .select('-itinerary');

  const total = await Trip.countDocuments({ userId: req.user._id });

  res.json({
    success: true,
    trips,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

const { enrichItineraryWithImages } = require('../services/placeImageService');

// @desc Get single trip
// @route GET /api/trips/:id
const getTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({ success: false, message: 'Trip not found' });
  }

  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  // If itinerary exists and lacks photos, enrich on the fly
  if (trip.itinerary && Array.isArray(trip.itinerary.days)) {
    const hasPhotos = trip.itinerary.days.some(d => 
      (d.morning && d.morning.some(a => a.photo)) || 
      (d.hotel && d.hotel.photo)
    );
    if (!hasPhotos) {
      try {
        trip.itinerary = await enrichItineraryWithImages(trip.itinerary, trip.destination);
        await Trip.findByIdAndUpdate(trip._id, { itinerary: trip.itinerary });
      } catch (e) {
        console.warn('[TripController] Could not auto-enrich trip photos:', e.message);
      }
    }
  }

  res.json({ success: true, trip });
});

// @desc Update trip
// @route PUT /api/trips/:id
const updateTrip = asyncHandler(async (req, res) => {
  let trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({ success: false, message: 'Trip not found' });
  }

  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const allowedFields = [
    'source', 'destination', 'startDate', 'endDate', 'numberOfDays',
    'travelers', 'budget', 'currency', 'travelStyle', 'interests',
    'itinerary', 'hotels', 'restaurants', 'hiddenGems', 'estimatedCost', 'status',
  ];
  const updates = {};
  allowedFields.forEach(field => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  trip = await Trip.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });

  res.json({ success: true, message: 'Trip updated successfully', trip });
});

// @desc Delete trip
// @route DELETE /api/trips/:id
const deleteTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({ success: false, message: 'Trip not found' });
  }

  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  await trip.deleteOne();

  res.json({ success: true, message: 'Trip deleted successfully' });
});

module.exports = { createTrip, getTrips, getTrip, updateTrip, deleteTrip };
