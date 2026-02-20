const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const User = require('../models/User');

const registerSchema = Joi.object({
  // Accept either { name, email, password } or { identifier, password, role }
  name: Joi.string().min(2).optional(),
  email: Joi.string().email().optional(),
  identifier: Joi.string().optional(),
  password: Joi.string().min(4).required(),
  role: Joi.string().optional(),
  skipLogin: Joi.boolean().optional()
});

const loginSchema = Joi.object({
  email: Joi.string().email().optional(),
  identifier: Joi.string().optional(),
  password: Joi.string().required()
});

const JWT_SECRET = process.env.JWT_SECRET || 'test_jwt_secret';

const generateAccessToken = (user) => {
  return jwt.sign({ sub: user._id, role: user.role }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '15m' });
};

const generateRefreshToken = () => {
  return jwt.sign({}, JWT_SECRET, { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' });
};

exports.register = async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  const { name, email, password, identifier, role, skipLogin } = value;
  try {
    // Support registration via identifier (studentId/phone) or standard email registration
    if (identifier) {
      // If identifier looks like an email, use email field
      if (identifier.includes('@')) {
        const existing = await User.findOne({ email: identifier });
        if (existing) return res.status(409).json({ message: 'Email already registered' });
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ name: name || identifier, email: identifier, password: hashed, role: role || 'student' });
        if (skipLogin) {
          return res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
        }
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken();
        user.refreshTokens.push({ token: refreshToken });
        await user.save();
        const refreshCookieOptions = {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
          maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
        };
        const accessCookieOptions = {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
          maxAge: 1000 * 60 * 15 // 15 minutes
        };
        res.cookie('refreshToken', refreshToken, refreshCookieOptions);
        res.cookie('accessToken', accessToken, accessCookieOptions);
        return res.json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
      }

      // Non-email identifier: use externalId
      const existing = await User.findOne({ externalId: identifier });
      if (existing) return res.status(409).json({ message: 'Identifier already registered' });
      const hashed = await bcrypt.hash(password, 10);
      const user = await User.create({ name: name || identifier, externalId: identifier, password: hashed, role: role || 'student' });
      if (skipLogin) {
        return res.status(201).json({ id: user._id, name: user.name, externalId: user.externalId, role: user.role });
      }
      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken();
      user.refreshTokens.push({ token: refreshToken });
      await user.save();
      const refreshCookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
      };
      const accessCookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 1000 * 60 * 15 // 15 minutes
      };
      res.cookie('refreshToken', refreshToken, refreshCookieOptions);
      res.cookie('accessToken', accessToken, accessCookieOptions);
      return res.json({ accessToken, user: { id: user._id, name: user.name, externalId: user.externalId, role: user.role } });
    }

    // Fallback: email registration
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    if (skipLogin) {
      return res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
    }
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken();
    user.refreshTokens.push({ token: refreshToken });
    await user.save();

    // set httpOnly cookies: refreshToken (long) and accessToken (short)
    const refreshCookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    };
    const accessCookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 1000 * 60 * 15 // 15 minutes
    };
    res.cookie('refreshToken', refreshToken, refreshCookieOptions);
    res.cookie('accessToken', accessToken, accessCookieOptions);
    // return user metadata and access token; refresh token is in httpOnly cookie
    res.json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  const { email, password, identifier } = value;
  try {
    let user;
    if (email) {
      user = await User.findOne({ email });
    } else if (identifier) {
      if (identifier.includes('@')) {
        user = await User.findOne({ email: identifier });
      } else {
        user = await User.findOne({ externalId: identifier });
      }
    }
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken();
    user.refreshTokens.push({ token: refreshToken });
    await user.save();

    const refreshCookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7
    };
    const accessCookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 1000 * 60 * 15
    };
    res.cookie('refreshToken', refreshToken, refreshCookieOptions);
    res.cookie('accessToken', accessToken, accessCookieOptions);
    res.json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.refresh = async (req, res) => {
  const refreshToken = req.cookies && req.cookies.refreshToken;
  if (!refreshToken) return res.status(400).json({ message: 'Missing refresh token' });

  try {
    const user = await User.findOne({ 'refreshTokens.token': refreshToken });
    if (!user) return res.status(403).json({ message: 'Invalid refresh token' });

    try {
      jwt.verify(refreshToken, JWT_SECRET);
    } catch (err) {
      return res.status(403).json({ message: 'Expired or invalid refresh token' });
    }

    const accessToken = generateAccessToken(user);
    const accessCookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 1000 * 60 * 15
    };
    res.cookie('accessToken', accessToken, accessCookieOptions);
    // optional: rotate refresh token (keep simple here)
    res.json({ accessToken, message: 'token refreshed' });
  } catch (err) {
    console.error('Refresh error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.logout = async (req, res) => {
  try {
    const refreshToken = req.cookies && req.cookies.refreshToken;
    if (refreshToken) {
      await User.updateOne({}, { $pull: { refreshTokens: { token: refreshToken } } });
    }
    res.clearCookie('refreshToken');
    res.clearCookie('accessToken');
    res.json({ message: 'Logged out' });
  } catch (err) {
    console.error('Logout error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.me = async (req, res) => {
  const user = await User.findById(req.userId).select('-password -refreshTokens');
  // return fresh response (avoid 304 caching for auth info)
  res.set('Cache-Control', 'no-store');
  res.json({ user });
};
