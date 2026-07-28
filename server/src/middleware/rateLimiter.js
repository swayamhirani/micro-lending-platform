import rateLimit from 'express-rate-limit';

const createLimiter = (windowMs, max, errorMessage) => rateLimit({
  windowMs,
  max,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      status: 'fail',
      message: errorMessage,
    });
  },
});

export const generalLimiter = createLimiter(
  15 * 60 * 1000,
  100,
  'Too many requests, please try again later'
);

export const authLimiter = createLimiter(
  15 * 60 * 1000,
  10,
  'Too many authentication attempts, please try again later'
);

export const paymentLimiter = createLimiter(
  15 * 60 * 1000,
  20,
  'Too many payment requests, please try again later'
);

export const apiLimiter = createLimiter(
  15 * 60 * 1000,
  60,
  'Too many API requests, please try again later'
);
