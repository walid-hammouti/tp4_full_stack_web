const rateLimit = require('express-rate-limit');

const baseOptions = { windowMs: 15 * 60 * 1000, standardHeaders: true, legacyHeaders: false };

const rateLimited = (message) => (_req, res) =>
  res.status(429).json({ success: false, message, errors: [] });

// Generous global cap: plenty for normal browsing/API use (including a dev
// session with HMR reloads), while still blunting runaway clients.
const apiLimiter = rateLimit({
  ...baseOptions,
  limit: 300,
  handler: rateLimited('Too many requests. Please wait a few minutes and try again.'),
});

// Sign-in brute-force protection. Only FAILED attempts count toward the
// limit (successful sign-ins are skipped), so logging in normally —
// repeatedly, or via Google — can never lock you out. Keyed per IP + email
// so failures for one account don't lock out everyone else behind the
// same IP (shared classroom/NAT addresses).
const loginLimiter = rateLimit({
  ...baseOptions,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => `${req.ip}:${(req.body?.email || '').trim().toLowerCase()}`,
  handler: rateLimited('Too many failed sign-in attempts. Please wait a few minutes before trying again.'),
});

module.exports = { apiLimiter, loginLimiter };
