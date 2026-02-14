const connectDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/schoolerp');
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
};

start();
