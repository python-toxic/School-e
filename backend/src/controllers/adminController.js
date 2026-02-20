const Joi = require('joi');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Student = require('../models/Student');

const createUserSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().optional(),
  identifier: Joi.string().optional(), // allow externalId registrations
  password: Joi.string().min(4).required(),
  role: Joi.string().valid('super-admin','admin','teacher','student','parent').default('admin')
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).optional(),
  email: Joi.string().email().optional(),
  password: Joi.string().min(4).optional(),
  role: Joi.string().valid('super-admin','admin','teacher','student','parent').optional()
});

exports.listUsers = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 25);
    const skip = (page - 1) * limit;
    const filter = {};
    if (req.query.role) filter.role = req.query.role;

    const [users, total] = await Promise.all([
      User.find(filter).select('-password -refreshTokens').sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(filter)
    ]);

    res.json({ data: users, meta: { total, page, limit } });
  } catch (err) {
    console.error('listUsers error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -refreshTokens');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('getUser error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createUser = async (req, res) => {
  const { error, value } = createUserSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  try {
    // Support creating users with either email or external identifier
    if (value.email) {
      const existing = await User.findOne({ email: value.email });
      if (existing) return res.status(200).json({ id: existing._id, name: existing.name, email: existing.email, role: existing.role });
      const hashed = await bcrypt.hash(value.password, 10);
      const user = await User.create({ name: value.name, email: value.email, password: hashed, role: value.role });
      return res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
    }

    if (value.identifier) {
      const existing = await User.findOne({ externalId: value.identifier });
      if (existing) return res.status(200).json({ id: existing._id, name: existing.name, externalId: existing.externalId, role: existing.role });
      const hashed = await bcrypt.hash(value.password, 10);
      const user = await User.create({ name: value.name || value.identifier, externalId: value.identifier, password: hashed, role: value.role });
      return res.status(201).json({ id: user._id, name: user.name, externalId: user.externalId, role: user.role });
    }

    // Fallback: require email or identifier
    return res.status(400).json({ message: 'email or identifier required' });
  } catch (err) {
    // Handle duplicate-null-email index collisions by normalizing existing docs and retrying once
    if (err && err.code === 11000 && err.keyValue && Object.prototype.hasOwnProperty.call(err.keyValue, 'email') && err.keyValue.email === null) {
      try {
        console.error('createUser error: duplicate null email, attempting cleanup');
        // remove email:null entries so sparse unique index can function
        await User.updateMany({ email: null }, { $unset: { email: "" } });
        // retry creation once
        if (value.email) {
          const hashed = await bcrypt.hash(value.password, 10);
          const user = await User.create({ name: value.name, email: value.email, password: hashed, role: value.role });
          return res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
        }
        if (value.identifier) {
          const hashed = await bcrypt.hash(value.password, 10);
          const user = await User.create({ name: value.name || value.identifier, externalId: value.identifier, password: hashed, role: value.role });
          return res.status(201).json({ id: user._id, name: user.name, externalId: user.externalId, role: user.role });
        }
      } catch (e2) {
        console.error('createUser retry error:', e2);
      }
    }
    console.error('createUser error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateUser = async (req, res) => {
  const { error, value } = updateUserSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (value.name) user.name = value.name;
    if (value.email) user.email = value.email;
    if (value.role) user.role = value.role;
    if (value.password) user.password = await bcrypt.hash(value.password, 10);
    await user.save();
    res.json({ id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (err) {
    console.error('updateUser error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error('deleteUser error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.stats = async (req, res) => {
  try {
    const userCounts = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);
    const countsByRole = userCounts.reduce((acc, cur) => { acc[cur._id] = cur.count; return acc; }, {});
    // Build dashboard-friendly shape expected by frontend
    const totalStudents = countsByRole.student || (await Student.countDocuments().catch(() => 0));
    const totalStaff = (countsByRole.teacher || 0) + (countsByRole['admin'] || 0) + (countsByRole['super-admin'] || 0);
    const totalFees = 0; // fees not implemented yet
    const attendancePercentage = 0; // attendance not implemented yet

    res.json({ totalStudents, totalStaff, totalFees, attendancePercentage, usersByRole: countsByRole });
  } catch (err) {
    console.error('stats error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = exports;
