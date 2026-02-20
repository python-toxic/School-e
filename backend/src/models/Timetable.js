const mongoose = require('mongoose');

const periodSchema = new mongoose.Schema({
  periodNumber: { type: Number, required: true },
  subject: { type: String },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' }
}, { _id: false });

const daySchema = new mongoose.Schema({
  day: { type: String, required: true },
  periods: { type: [periodSchema], default: [] }
}, { _id: false });

const timetableSchema = new mongoose.Schema({
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true, unique: true },
  entries: { type: [daySchema], default: [] },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Timetable', timetableSchema);
