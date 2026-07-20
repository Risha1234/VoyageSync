'use strict';

const path = require('path');

// Load .env from the project root (backend/.env)
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

// ─── Required variable definitions ───────────────────────────────────────────
const REQUIRED_VARS = [
  'PORT',
  'NODE_ENV',
  'DATABASE_URL',
  'JWT_ACCESS_SECRET',
  'JWT_ACCESS_EXPIRES_IN',
  'JWT_REFRESH_SECRET',
  'JWT_REFRESH_EXPIRES_IN',
];

// ─── Validation ───────────────────────────────────────────────────────────────
function validateEnv() {
  const missing = REQUIRED_VARS.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error(
      `\n[ENV] ❌  Missing required environment variables:\n  → ${missing.join('\n  → ')}\n`
    );
    process.exit(1);
  }

  console.log('[ENV] ✅  All required environment variables are present.');
}

// ─── Parsed, typed config object ─────────────────────────────────────────────
const env = {
  port: parseInt(process.env.PORT, 10) || 5001,
  nodeEnv: process.env.NODE_ENV || 'development',
  isDev: (process.env.NODE_ENV || 'development') === 'development',
  isProd: process.env.NODE_ENV === 'production',

  db: {
    url: process.env.DATABASE_URL,
  },

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
  },

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:4173',
  },

  cookie: {
    secure: process.env.COOKIE_SECURE === 'true',
  },
};

module.exports = { env, validateEnv };
