const Joi = require('joi');
const Notice = require('../models/Notice');

const schema = Joi.object({ title: Joi.string().required(), body: Joi.string().required(), audience: Joi.string().valid('all','students','teachers','parents','admins').default('all') });

exports.create = async (req, res) => {
  const { error, value } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });
  try {
    const n = await Notice.create({ ...value, author: req.userId });
    res.status(201).json(n);
  } catch (err) {
    console.error('notice create', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.list = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete = async (req, res) => {
  try {
    const n = await Notice.findByIdAndDelete(req.params.id);
    if (!n) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = exports;
