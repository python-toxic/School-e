const mongoose = require('mongoose');
const logger = console;

const connectDB = async (mongoUri) => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    logger.log('MongoDB connected');
    // Ensure email unique index is sparse to allow multiple users without email (externalId users)
    try {
      const db = mongoose.connection.db;
      const usersCol = db.collection('users');
      const indexes = await usersCol.indexes();
      const emailIndex = indexes.find(i => i.name === 'email_1');
      if (emailIndex && !emailIndex.sparse) {
        // drop existing non-sparse index and recreate as sparse unique
        try {
          await usersCol.dropIndex('email_1');
          await usersCol.createIndex({ email: 1 }, { unique: true, sparse: true });
          logger.log('Recreated email index as unique+sparse');
        } catch (e) {
          logger.error('Failed to recreate email index:', e.message || e);
        }
      } else if (!emailIndex) {
        // ensure index exists
        try {
          await usersCol.createIndex({ email: 1 }, { unique: true, sparse: true });
          logger.log('Created email unique+sparse index');
        } catch (e) {
          logger.error('Failed to create email index:', e.message || e);
        }
      }
    } catch (e) {
      logger.error('Index normalization error', e.message || e);
    }
  } catch (err) {
    logger.error('MongoDB connection error', err);
    process.exit(1);
  }
};

module.exports = connectDB;
