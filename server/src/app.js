import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import cors from 'cors';
import mongoSanitize from 'express-mongo-sanitize';
import morgan from 'morgan';
import env from './config/env.js';
import logger, { stream } from './utils/logger.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// ─── Security HTTP Headers ──────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https:'],
      scriptSrc: ["'self'", 'https://js.stripe.com'],
      frameSrc: ["'self'", 'https://js.stripe.com'],
      connectSrc: ["'self'", 'https://api.stripe.com'],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

// ─── CORS Configuration ────────────────────────────────────────────────────
app.use(cors({
  origin: env.CLIENT_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// ─── Request Logging ────────────────────────────────────────────────────────
app.use(morgan(
  env.NODE_ENV === 'development' ? 'dev' : 'combined',
  { stream }
));

// ─── Stripe Webhook (raw body — MUST come before JSON parser) ───────────────
app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }));

// ─── Body Parsers ───────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// ─── MongoDB Injection Protection ───────────────────────────────────────────
app.use(mongoSanitize());

// ─── Rate Limiting ──────────────────────────────────────────────────────────
app.use('/api', generalLimiter);

// ─── Static Files ───────────────────────────────────────────────────────────
app.use('/uploads', express.static(env.UPLOAD_PATH));

// ─── Health Check ───────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    message: 'MicroLend API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: env.NODE_ENV,
  });
});

// ─── API Routes (will be mounted in Phase 2+) ──────────────────────────────
// app.use('/api/auth', authRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/loans', loanRoutes);
// app.use('/api/repayments', repaymentRoutes);
// app.use('/api/investments', investmentRoutes);
// app.use('/api/stripe', stripeRoutes);
// app.use('/api/notifications', notificationRoutes);
// app.use('/api/admin', adminRoutes);

// ─── 404 Handler ────────────────────────────────────────────────────────────
app.use(notFoundHandler);

// ─── Central Error Handler ──────────────────────────────────────────────────
app.use(errorHandler);

export default app;
