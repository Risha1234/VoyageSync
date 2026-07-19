'use strict';

/**
 * AppError — Operational (expected) errors.
 *
 * Distinguish these from programming errors:
 *   - Operational errors  → caught, handled, client receives clean JSON
 *   - Programming errors  → crash the process (caught by global handlers)
 *
 * Usage:
 *   throw new AppError('User not found', 404);
 *   throw new AppError('Invalid credentials', 401);
 */
class AppError extends Error {
  /**
   * @param {string}  message     - Human-readable error message.
   * @param {number}  statusCode  - HTTP status code (default 500).
   * @param {object}  [data]      - Optional extra data to include in the response.
   */
  constructor(message, statusCode = 500, data = null) {
    super(message);

    this.name = 'AppError';
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error';
    this.isOperational = true; // Flag for global error handler
    this.data = data;

    // Capture a clean stack trace that omits this constructor
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
