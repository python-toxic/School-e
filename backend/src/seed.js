const connectDB = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/schoolerp';

const users = [
  { externalId: 'ADMIN001', name: 'School Admin', email: 'admin@school.com', role: 'admin' },
  { externalId: 'TEACH001', name: 'Teacher One', email: 'teacher1@school.com', role: 'teacher' },
  { externalId: 'STUD001', name: 'Student One', email: 'student1@school.com', role: 'student' },
  { externalId: 'PARENT001', name: 'Parent One', email: 'parent1@school.com', role: 'parent' }
];

const PASSWORD = process.env.SEED_PASSWORD || 'schoolpass123';

const run = async () => {
  await connectDB(MONGO_URI);
  try {
    for (const u of users) {
      const existing = await User.findOne({ email: u.email });
      if (existing) {
        console.log(`Skipping existing user: ${u.email}`);
        continue;
      }
      const hashed = await bcrypt.hash(PASSWORD, 10);
      const created = await User.create({ ...u, password: hashed });
      console.log(`Created user: ${created.email} (${created.role}) externalId=${created.externalId}`);
    }
    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error', err);
    process.exit(1);
  }
};

if (require.main === module) run();

module.exports = run;
