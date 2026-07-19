'use strict';

const { validationResult } = require('express-validator');
const { sendError } = require('../utils/response');

/**
 * validate — Runs after express-validator chains.
 *
 * Collects any validation errors and immediately returns a structured
 * 422 response so the controller is only ever called with valid data.
 *
 * Usage:
 *   router.post('/register', registerValidation, validate, controller.register);
 *
 * Error shape:
 * {
 *   "success": false,
 *   "message": "Validation failed",
 *   "errors": [
 *     { "field": "email", "message": "Must be a valid email address" },
 *     ...
 *   ]
 * }
 */
const validate = (req, res, next) => {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    const errors = result.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
    }));

    return sendError(res, {
      statusCode: 422,
      message: 'Validation failed',
      errors,
    });
  }

  next();
};

module.exports = validate;
