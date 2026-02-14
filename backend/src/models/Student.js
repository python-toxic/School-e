const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  // identifiers used by frontend
  studentId: { type: String, unique: true, sparse: true },
  admissionNumber: { type: String, unique: true, sparse: true },
  name: { type: String, required: true },
  rollNumber: { type: String },

  // detailed fields
  externalId: { type: String, unique: true, sparse: true },
  firstName: { type: String },
  lastName: { type: String },
  dob: { type: Date },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  phone: { type: String },
  email: { type: String, lowercase: true, trim: true },
  guardian: {
    name: String,
    phone: String,
    relation: String,
  },
  address: { type: String },
  admissionDate: { type: Date, default: Date.now },
  class: { type: String },
  section: { type: String },
  status: { type: String, enum: ['active','inactive','pending'], default: 'active' },
  documents: [
    {
      filename: String,
      path: String,
      mimetype: String,
      size: Number,
      uploadedAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
