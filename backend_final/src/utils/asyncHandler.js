'use strict';

/**
 * asyncHandler — Wraps an async Express route handler and automatically
 * forwards any rejected promise to Express's `next(err)` error pipeline.
 *
 * Without this wrapper every async controller would need an explicit
 * try/catch block. With it, controllers stay clean and focused on logic.
 *
 * Usage:
 *   router.get('/me', asyncHandler(authController.getCurrentUser));
 *
 * @param   {Function} fn  - Async Express route handler (req, res, next).
 * @returns {Function}     - Standard Express middleware function.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
