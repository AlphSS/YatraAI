const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  place: String,
  description: String,
  duration: String,
  estimatedCost: Number,
  distance: String,
  transport: String,
  mapsLink: String,
  coordinates: {
    lat: Number,
    lng: Number,
  },
}, { _id: false });

const daySchema = new mongoose.Schema({
  day: Number,
  date: String,
  title: String,
  morning: [activitySchema],
  afternoon: [activitySchema],
  evening: [activitySchema],
  night: [activitySchema],
  restaurants: [mongoose.Schema.Types.Mixed],
  hotel: mongoose.Schema.Types.Mixed,
  estimatedCost: Number,
  travelTips: [String],
}, { _id: false });

const tripSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  source: { type: String, required: true, trim: true },
  destination: { type: String, required: true, trim: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  numberOfDays: { type: Number, required: true },
  travelers: { type: Number, required: true, default: 1 },
  budget: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  travelStyle: { type: String },
  interests: [String],
  transportPreference: String,
  hotelPreference: String,
  foodPreference: String,
  itinerary: {
    tripTitle: String,
    summary: String,
    totalEstimatedCost: Number,
    currency: String,
    days: [daySchema],
    hiddenGems: [mongoose.Schema.Types.Mixed],
    localFood: [mongoose.Schema.Types.Mixed],
    safetyTips: [String],
    packingList: [String],
  },
  hotels: [mongoose.Schema.Types.Mixed],
  restaurants: [mongoose.Schema.Types.Mixed],
  hiddenGems: [mongoose.Schema.Types.Mixed],
  estimatedCost: Number,
  status: {
    type: String,
    enum: ['draft', 'active', 'completed', 'cancelled'],
    default: 'active',
  },
}, {
  timestamps: true,
});

tripSchema.index({ userId: 1, createdAt: -1 });

const Trip = mongoose.model('Trip', tripSchema);
module.exports = Trip;
