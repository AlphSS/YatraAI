const TrustedContact = require('../models/TrustedContact');
const { asyncHandler } = require('../middleware/errorMiddleware');

const getContacts = asyncHandler(async (req, res) => {
  const contacts = await TrustedContact.find({ userId: req.user._id }).sort({ isPrimary: -1, createdAt: -1 });
  res.json({ success: true, contacts });
});

const addContact = asyncHandler(async (req, res) => {
  const { name, phoneNumber, relationship, isPrimary } = req.body;
  if (!name || !phoneNumber || !relationship) {
    return res.status(400).json({ success: false, message: 'Name, phone number, and relationship are required' });
  }

  if (isPrimary) {
    await TrustedContact.updateMany({ userId: req.user._id }, { isPrimary: false });
  }

  const contact = await TrustedContact.create({
    userId: req.user._id,
    name: name.trim(),
    phoneNumber: phoneNumber.trim(),
    relationship: relationship.trim(),
    isPrimary: !!isPrimary,
  });

  res.status(201).json({ success: true, message: 'Trusted contact added successfully', contact });
});

const updateContact = asyncHandler(async (req, res) => {
  const contact = await TrustedContact.findById(req.params.id);
  if (!contact) {
    return res.status(404).json({ success: false, message: 'Contact not found' });
  }

  if (contact.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  const { name, phoneNumber, relationship, isPrimary } = req.body;

  if (isPrimary) {
    await TrustedContact.updateMany({ userId: req.user._id }, { isPrimary: false });
  }

  if (name) contact.name = name.trim();
  if (phoneNumber) contact.phoneNumber = phoneNumber.trim();
  if (relationship) contact.relationship = relationship.trim();
  if (isPrimary !== undefined) contact.isPrimary = isPrimary;

  await contact.save();
  res.json({ success: true, message: 'Contact updated successfully', contact });
});

const deleteContact = asyncHandler(async (req, res) => {
  const contact = await TrustedContact.findById(req.params.id);
  if (!contact) {
    return res.status(404).json({ success: false, message: 'Contact not found' });
  }

  if (contact.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Access denied' });
  }

  await contact.deleteOne();
  res.json({ success: true, message: 'Contact removed successfully' });
});

module.exports = { getContacts, addContact, updateContact, deleteContact };
