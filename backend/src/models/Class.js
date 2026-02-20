const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  section: { type: String, required: true },
  classTeacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  // feeStructure contains default fees for this class (can be customized per class)
  feeStructure: [
    {
      title: { type: String, required: true },
      amount: { type: Number, required: true, default: 0 }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);
