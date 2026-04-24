import Contact from '../models/Contact.js';
import mongoose from 'mongoose';

export async function getContacts(req, res, next) {
  try {
    const { search, group, favorite, page = 1, limit = 24, sort = 'name' } = req.query;
    const query = { user: req.user._id };

    if (search) {
      query.$or = [
        { name:  { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }
    if (group && group !== 'all') query.group = group;
    if (favorite === 'true') query.isFavorite = true;

    const sortMap = {
      name: { name: 1 }, '-name': { name: -1 },
      newest: { createdAt: -1 }, oldest: { createdAt: 1 }
    };
    const skip = (Number(page) - 1) * Number(limit);
    const total = await Contact.countDocuments(query);

    const contacts = await Contact.find(query)
      .sort(sortMap[sort] || { name: 1 })
      .skip(skip)
      .limit(Number(limit))
      .select('-__v');

    res.json({
      success: true,
      count: contacts.length,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      contacts
    });
  } catch (err) { next(err); }
}

export async function getContact(req, res, next) {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, user: req.user._id });
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found.' });
    res.json({ success: true, contact });
  } catch (err) { next(err); }
}

export async function createContact(req, res, next) {
  try {
    const data = { ...req.body, user: req.user._id };
    if (req.file) data.avatar = `/uploads/${req.file.filename}`;

    // Parse nested address if sent as JSON string
    if (typeof data.address === 'string') {
      try { data.address = JSON.parse(data.address); } catch {}
    }
    if (typeof data.socialLinks === 'string') {
      try { data.socialLinks = JSON.parse(data.socialLinks); } catch {}
    }

    const contact = await Contact.create(data);
    res.status(201).json({ success: true, message: 'Contact added!', contact });
  } catch (err) { next(err); }
}

export async function updateContact(req, res, next) {
  try {
    const existing = await Contact.findOne({ _id: req.params.id, user: req.user._id });
    if (!existing) return res.status(404).json({ success: false, message: 'Contact not found.' });

    const data = { ...req.body };
    if (req.file) data.avatar = `/uploads/${req.file.filename}`;
    if (typeof data.address === 'string') { try { data.address = JSON.parse(data.address); } catch {} }
    if (typeof data.socialLinks === 'string') { try { data.socialLinks = JSON.parse(data.socialLinks); } catch {} }

    const contact = await Contact.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    res.json({ success: true, message: 'Contact updated!', contact });
  } catch (err) { next(err); }
}

export async function deleteContact(req, res, next) {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, user: req.user._id });
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found.' });
    await contact.deleteOne();
    res.json({ success: true, message: 'Contact deleted.' });
  } catch (err) { next(err); }
}

export async function toggleFavorite(req, res, next) {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, user: req.user._id });
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found.' });

    contact.isFavorite = !contact.isFavorite;
    await contact.save();
    res.json({
      success: true,
      message: contact.isFavorite ? 'Added to favorites!' : 'Removed from favorites.',
      isFavorite: contact.isFavorite
    });
  } catch (err) { next(err); }
}

export async function getStats(req, res, next) {
  try {
    const uid = new mongoose.Types.ObjectId(req.user._id);
    const [total, favorites, groupData] = await Promise.all([
      Contact.countDocuments({ user: uid }),
      Contact.countDocuments({ user: uid, isFavorite: true }),
      Contact.aggregate([
        { $match: { user: uid } },
        { $group: { _id: '$group', count: { $sum: 1 } } }
      ])
    ]);
    const groups = {};
    groupData.forEach(g => { groups[g._id] = g.count; });
    res.json({ success: true, stats: { total, favorites, groups } });
  } catch (err) { next(err); }
}

export async function bulkDelete(req, res, next) {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || !ids.length) {
      return res.status(400).json({ success: false, message: 'Provide contact IDs.' });
    }
    const result = await Contact.deleteMany({ _id: { $in: ids }, user: req.user._id });
    res.json({ success: true, message: `${result.deletedCount} contact(s) deleted.` });
  } catch (err) { next(err); }
}