const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function userInfo(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) return res.status(409).json({ success: false, message: 'An account with this email already exists.', errors: [] });
    const passwordHash = await bcrypt.hash(password, 12);
    // The designated lab administrator is configured only on the server, never by client input.
    const isAdmin = process.env.ADMIN_EMAIL && email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase();
    const user = await User.create({ name, email, passwordHash, role: isAdmin ? 'admin' : 'user' });
    return res.status(201).json({ success: true, message: 'User registered successfully.', data: { user: userInfo(user) } });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: 'An account with this email already exists.', errors: [] });
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.', errors: [] });
    }
    const token = jwt.sign({ sub: user._id.toString(), email: user.email, name: user.name, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
    return res.status(200).json({ success: true, message: 'Login successful.', data: { token, user: userInfo(user) } });
  } catch (error) { return next(error); }
}

// `authenticate` has already verified the provider-signed ID token before this
// controller runs. Keep the provider token rather than minting a second token.
function oauthLogin(req, res) {
  const { sub, email, name, role } = req.user;
  if (!email) return res.status(400).json({ success: false, message: 'The OAuth provider did not return an email address.', errors: [] });
  return res.status(200).json({
    success: true,
    message: 'OAuth login successful.',
    data: { user: { id: sub, name: name || email, email, role: role || 'user' } }
  });
}

module.exports = { register, login, oauthLogin };
