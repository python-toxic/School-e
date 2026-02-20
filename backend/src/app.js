require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');


const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const admissionRoutes = require('./routes/admission');
const adminRoutes = require('./routes/admin');
const noticesRoutes = require('./routes/notices');
const dashboardRoutes = require('./routes/dashboard');
const cookieParser = require('cookie-parser');

const studentsRoutes = require('./routes/students');
const feesRoutes = require('./routes/fees');
const teachersRoutes = require('./routes/teachers');
const staffRoutes = require('./routes/staff');
const classesRoutes = require('./routes/classes');
const timetableRoutes = require('./routes/timetable');
const app = express();

// Disable ETag to avoid conditional 304 responses interfering with frontend dev
app.set('etag', false);

app.use(helmet());

const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: FRONTEND_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

app.use('/api/auth', authRoutes);
app.use('/api/protected', protectedRoutes);
app.use('/api/admissions', admissionRoutes);
app.use('/api/admin', adminRoutes);

app.use('/api/students', studentsRoutes);
app.use('/api/fees', feesRoutes);
app.use('/api/teachers', teachersRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/classes', classesRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/notices', noticesRoutes);
app.use('/api/dashboard', dashboardRoutes);
// serve uploaded files
const path = require('path');
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.get('/', (req, res) => res.json({ message: 'School ERP backend running' }));

module.exports = app;
