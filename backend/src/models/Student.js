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

// Ensure every student has a unique externalId. If externalId is missing or null,
// populate it from the document `_id` which is unique and available before save.
studentSchema.pre('validate', function(next) {
  try {
    if (this.externalId === null) delete this.externalId;
    if (!this.externalId) {
      // `_id` is generated for new documents; use it as a stable unique externalId
      this.externalId = this._id ? this._id.toString() : require('mongoose').Types.ObjectId().toString();
    }
    next();
  } catch (err) {
    next(err);
  }
});
module.exports = mongoose.model('Student', studentSchema);
