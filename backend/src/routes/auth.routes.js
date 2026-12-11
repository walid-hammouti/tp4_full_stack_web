const express = require('express');
const { register, login, oauthLogin } = require('../controllers/auth.controller');
const authenticate = require('../middleware/auth');
const { validateRegistration, validateLogin } = require('../middleware/validate');
const { loginLimiter } = require('../middleware/rateLimiters');

const router = express.Router();
router.post('/register', validateRegistration, register);
router.post('/login', loginLimiter, validateLogin, login);
router.post('/oauth', loginLimiter, authenticate, oauthLogin);
module.exports = router;
