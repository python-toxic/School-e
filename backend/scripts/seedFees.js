require('dotenv').config();
const connectDB = require('../src/config/db');
const mongoose = require('mongoose');
const Fee = require('../src/models/Fee');
const Student = require('../src/models/Student');

async function run() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/schoolerp';
  await connectDB(mongoUri);

  try {
    const students = await Student.find().limit(200).lean();
    if (!students.length) {
      console.log('No students found. Seed aborted.');
      process.exit(0);
    }

    let created = 0;
    for (const s of students) {
      // If student already has fees, skip to avoid duplicates
      const existing = await Fee.findOne({ student: s._id }).lean();
      if (existing) continue;

      // create two sample fees: tuition and development
      const year = new Date().getFullYear();
      const tuition = {
        student: s._id,
        title: `Tuition Fees ${year}`,
        dueDate: new Date(year, 5, 10),
        amount: Math.floor(5000 + Math.random() * 10000),
        status: Math.random() > 0.4 ? 'pending' : 'paid',
        paymentDate: null,
        remarks: ''
      };
      if (tuition.status === 'paid') tuition.paymentDate = new Date(year, 4, 15);

      const dev = {
        student: s._id,
        title: `Development Fees ${year}`,
        dueDate: new Date(year, 6, 1),
        amount: Math.floor(1000 + Math.random() * 4000),
        status: Math.random() > 0.6 ? 'pending' : 'paid',
        paymentDate: null,
        remarks: ''
      };
      if (dev.status === 'paid') dev.paymentDate = new Date(year, 5, 2);

      await Fee.create([tuition, dev]);
      created += 2;
    }

    console.log(`Seed complete. Created ${created} fee records for ${students.length} students (skipped those with existing fees).`);
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    try {
      await mongoose.connection.close();
    } catch (e) {
      // ignore
    }
    process.exit(0);
  }
}

run();
