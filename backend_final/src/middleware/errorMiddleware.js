'use strict';

const { env } = require('../config/env');
const AppError = require('../utils/errors');
const { sendError } = require('../utils/response');

// ─── Specific error converters ────────────────────────────────────────────────

/** Prisma: record not found */
function handlePrismaNotFound(err) {
  return new AppError('The requested resource was not found.', 404);
}

/** Prisma: unique constraint violation */
function handlePrismaUniqueConstraint(err) {
  const field = err.meta?.target ? err.meta.target.join(', ') : 'field';
  return new AppError(`A record with this ${field} already exists.`, 409);
}

/** JWT: token is invalid (bad signature, malformed) */
function handleJWTInvalid() {
  return new AppError('Invalid token. Please log in again.', 401);
}

/** JWT: token has expired */
function handleJWTExpired() {
  return new AppError('Your session has expired. Please log in again.', 401);
}

// ─── Global error handler ────────────────────────────────────────────────────

/**
 * Express 4-parameter error middleware.
 * Must be registered LAST in app.js after all routes.
 */
// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, next) => {
  let error = err;

  // ── Convert known third-party errors into AppErrors ──
  if (err.code === 'P2025') error = handlePrismaNotFound(err);
  if (err.code === 'P2002') error = handlePrismaUniqueConstraint(err);
  if (err.name === 'JsonWebTokenError') error = handleJWTInvalid();
  if (err.name === 'TokenExpiredError') error = handleJWTExpired();

  // ── Ensure we have an AppError shape ──
  if (!(error instanceof AppError)) {
    const status = error.statusCode || error.status || 500;
    const message =
      env.isDev
        ? error.message || 'Internal Server Error'
        : 'Internal Server Error';
    error = new AppError(message, status);
  }

  // ── Log error details in development ──
  if (env.isDev) {
    console.error('\n[ERROR]', {
      name: err.name,
      message: err.message,
      statusCode: error.statusCode,
      stack: err.stack,
    });
  }

  return sendError(res, {
    statusCode: error.statusCode,
    message: error.message,
    errors: error.data ? [error.data] : [],
  });
};

module.exports = errorMiddleware;
