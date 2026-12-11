const jwt = require('jsonwebtoken');
const { createRemoteJWKSet, jwtVerify } = require('jose');
const { oauthIsConfigured } = require('../config/env');

let remoteJwks;
function getRemoteJwks() {
  if (!remoteJwks) remoteJwks = createRemoteJWKSet(new URL(process.env.OAUTH_JWKS_URI));
  return remoteJwks;
}

async function authenticate(req, res, next) {
  const header = req.get('Authorization');
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication token is required.', errors: [] });
  }
  const token = header.slice(7).trim();
  if (!token) return res.status(401).json({ success: false, message: 'Authentication token is invalid.', errors: [] });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (_localError) {
    if (!oauthIsConfigured()) {
      return res.status(401).json({ success: false, message: 'Authentication token is invalid or expired.', errors: [] });
    }
    try {
      const { payload } = await jwtVerify(token, getRemoteJwks(), {
        issuer: process.env.OAUTH_ISSUER,
        audience: process.env.OAUTH_AUDIENCE
      });
      // External providers do not issue our app roles. Map the configured lab
      // administrator by verified email, without trusting browser input.
      req.user = {
        ...payload,
        role: process.env.ADMIN_EMAIL && payload.email?.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase()
          ? 'admin'
          : 'user'
      };
      return next();
    } catch (_oauthError) {
      return res.status(401).json({ success: false, message: 'Authentication token is invalid or expired.', errors: [] });
    }
  }
}

module.exports = authenticate;

function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Administrator access is required.', errors: [] });
  }
  return next();
}

module.exports.requireAdmin = requireAdmin;
