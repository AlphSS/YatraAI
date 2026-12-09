const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  type: {
    type: String,
    enum: ['hotel', 'restaurant', 'attraction', 'hidden_gem', 'destination'],
    required: true,
  },
  placeId: String,
  name: { type: String, required: true },
  address: String,
  rating: Number,
  photo: String,
  mapsLink: String,
  location: {
    lat: Number,
    lng: Number,
  },
  notes: String,
}, {
  timestamps: true,
});

wishlistSchema.index({ userId: 1, placeId: 1 }, { unique: true, sparse: true });

const Wishlist = mongoose.model('Wishlist', wishlistSchema);
module.exports = Wishlist;
