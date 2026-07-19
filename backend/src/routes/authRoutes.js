'use strict';

const { Router } = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');
const { registerValidation, loginValidation } = require('../validators/authValidator');

const router = Router();

// ─── Public Routes ────────────────────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Validation → Gate → Controller
 */
router.post(
  '/register',
  registerValidation,
  validate,
  authController.register
);

/**
 * POST /api/auth/login
 * Validation → Gate → Controller
 */
router.post(
  '/login',
  loginValidation,
  validate,
  authController.login
);

/**
 * POST /api/auth/logout
 * No auth required — clears the refresh cookie
 */
router.post('/logout', authController.logout);

/**
 * POST /api/auth/refresh
 * No auth required — reads the HttpOnly refresh cookie
 */
router.post('/refresh', authController.refreshToken);

/**
 * POST /api/auth/forgot-password
 * Stub — will be implemented with email service
 */
router.post('/forgot-password', authController.forgotPassword);

/**
 * GET /api/auth/google
 * Placeholder for Passport.js Google OAuth
 */
router.get('/google', authController.googleOAuth);

// ─── Protected Routes ─────────────────────────────────────────────────────────

/**
 * GET /api/auth/me
 * Requires valid Bearer access token
 */
router.get('/me', protect, authController.getCurrentUser);

module.exports = router;
