'use strict';

/**
 * Response utility — Standardizes all API responses so every endpoint
 * returns a consistent envelope shape regardless of who writes the controller.
 *
 * Success envelope:
 * {
 *   "success": true,
 *   "message": "...",
 *   "data": { ... }
 * }
 *
 * Error envelope (produced by errorMiddleware):
 * {
 *   "success": false,
 *   "message": "...",
 *   "errors": [ ... ]  // optional validation errors
 * }
 */

/**
 * Send a successful JSON response.
 *
 * @param {import('express').Response} res
 * @param {object}  options
 * @param {number}  [options.statusCode=200] - HTTP status code
 * @param {string}  [options.message='Success'] - Human-readable message
 * @param {*}       [options.data=null] - Payload to include
 */
const sendSuccess = (res, { statusCode = 200, message = 'Success', data = null } = {}) => {
  const body = { success: true, message };
  if (data !== null && data !== undefined) body.data = data;
  return res.status(statusCode).json(body);
};

/**
 * Send an error JSON response.
 *
 * Prefer throwing AppError inside controllers/services and letting
 * errorMiddleware call this, but it is also available directly.
 *
 * @param {import('express').Response} res
 * @param {object}  options
 * @param {number}  [options.statusCode=500]
 * @param {string}  [options.message='Something went wrong']
 * @param {Array}   [options.errors=[]] - Optional array of validation errors
 */
const sendError = (
  res,
  { statusCode = 500, message = 'Something went wrong', errors = [] } = {}
) => {
  const body = { success: false, message };
  if (errors.length > 0) body.errors = errors;
  return res.status(statusCode).json(body);
};

module.exports = { sendSuccess, sendError };
