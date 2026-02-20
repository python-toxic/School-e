const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  employeeId: { type: String, unique: true, sparse: true },
  type: { type: String, enum: ['teacher', 'staff'], required: true },
  name: { type: String, required: true },
  phone: { type: String },
  email: { type: String, lowercase: true, trim: true },
  designation: { type: String },
  department: { type: String },
  role: { type: String },
  address: { type: String },
  salary: { type: Number },
  dateOfJoining: { type: Date },
  status: { type: String, enum: ['active','inactive'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
