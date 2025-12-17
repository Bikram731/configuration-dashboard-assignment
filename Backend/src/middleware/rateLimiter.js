const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // WINDOW SIZE
  max: 100, // MAX 100 REQUESTS PER IP PER WINDOW
  message: {
    error: "Too many requests from this IP, please try again after 15 minutes"
  },
  standardHeaders: true, // RETURN RATE LIMIT INFO IN `RateLimit-*` HEADERS
  legacyHeaders: false, // DISABLE THE `X-RateLimit-*` HEADERS
});

module.exports = limiter;