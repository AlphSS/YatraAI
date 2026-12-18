const Wishlist = require('../models/Wishlist');
const { asyncHandler } = require('../middleware/errorMiddleware');

const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, wishlist });
});

const addToWishlist = asyncHandler(async (req, res) => {
  const { type, placeId, name, address, rating, photo, mapsLink, location, notes } = req.body;
  if (!type || !name) {
    return res.status(400).json({ success: false, message: 'Type and name are required' });
  }

  if (placeId) {
    const existing = await Wishlist.findOne({ userId: req.user._id, placeId });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Already saved in wishlist' });
    }
  }

  const item = await Wishlist.create({
    userId: req.user._id,
    type,
    placeId: placeId || null,
    name: name.trim(),
    address: address || '',
    rating: rating || null,
    photo: photo || null,
    mapsLink: mapsLink || '',
    location: location || null,
    notes: notes || '',
  });

  res.status(201).json({ success: true, message: 'Added to wishlist', item });
});

const removeFromWishlist = asyncHandler(async (req, res) => {
  const item = await Wishlist.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }

  if (item.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  await item.deleteOne();
  res.json({ success: true, message: 'Removed from wishlist' });
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
