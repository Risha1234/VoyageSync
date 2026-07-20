'use strict';

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const { env } = require('./config/env');
const errorMiddleware = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
const AppError = require('./utils/errors');

// ─── App instance ─────────────────────────────────────────────────────────────
const app = express();

// ─── Security headers (Helmet) ────────────────────────────────────────────────
app.use(helmet());

// ─── CORS ─────────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: env.cors.origin,
    credentials: true,          // allow cookies across origins
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ─── HTTP request logger (Morgan) ─────────────────────────────────────────────
// 'combined' format in production, 'dev' in development
app.use(morgan(env.isDev ? 'dev' : 'combined'));

// ─── Body parsers ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));         // parse JSON bodies
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ─── Cookie parser ────────────────────────────────────────────────────────────
app.use(cookieParser());

// ─── Global rate limiter ──────────────────────────────────────────────────────
// 100 requests per 15 minutes per IP — a reasonable starting point.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});
app.use('/api', globalLimiter);

// ─── Auth-specific rate limiter ───────────────────────────────────────────────
// Much stricter on auth endpoints to slow brute-force attacks.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts from this IP, please try again after 15 minutes.',
  },
});
app.use('/api/auth', authLimiter);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);

// ─── Health-check endpoint ────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'VoyageSync API is running.',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

// ─── 404 handler — catch unmatched routes ─────────────────────────────────────
app.all('*', (req, _res, next) => {
  next(new AppError(`Cannot ${req.method} ${req.originalUrl}`, 404));
});

// ─── Global error middleware (must be last) ───────────────────────────────────
app.use(errorMiddleware);

module.exports = app;
