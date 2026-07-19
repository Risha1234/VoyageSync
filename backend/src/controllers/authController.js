'use strict';

const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const AppError = require('../utils/errors');
const authService = require('../services/authService');
const tokenService = require('../services/tokenService');

// ─── Register ─────────────────────────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Body: { name, email, password }
 *
 * Creates a new user account, issues tokens, and sets the refresh cookie.
 */
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const user = await authService.registerUser({ name, email, password });

  const accessToken = tokenService.generateAccessToken(user.id);
  const refreshToken = tokenService.generateRefreshToken(user.id);

  tokenService.setRefreshTokenCookie(res, refreshToken);

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Account created successfully.',
    data: { user, accessToken },
  });
});

// ─── Login ────────────────────────────────────────────────────────────────────

/**
 * POST /api/auth/login
 * Body: { email, password }
 *
 * Validates credentials, issues tokens, and sets the refresh cookie.
 */
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await authService.loginUser({ email, password });

  const accessToken = tokenService.generateAccessToken(user.id);
  const refreshToken = tokenService.generateRefreshToken(user.id);

  tokenService.setRefreshTokenCookie(res, refreshToken);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Logged in successfully.',
    data: { user, accessToken },
  });
});

// ─── Logout ───────────────────────────────────────────────────────────────────

/**
 * POST /api/auth/logout
 * (No body required)
 *
 * Clears the refresh token cookie. The client is responsible for discarding
 * the access token from memory.
 */
const logout = asyncHandler(async (_req, res) => {
  tokenService.clearRefreshTokenCookie(res);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Logged out successfully.',
  });
});

// ─── Refresh Token ────────────────────────────────────────────────────────────

/**
 * POST /api/auth/refresh
 * (No body — reads the HttpOnly refresh token cookie)
 *
 * Verifies the refresh token, issues a new access token,
 * and rotates the refresh token cookie.
 */
const refreshToken = asyncHandler(async (req, res) => {
  const token = tokenService.getRefreshTokenFromCookie(req);

  if (!token) {
    throw new AppError('Refresh token not found. Please log in again.', 401);
  }

  // Verify — throws JsonWebTokenError / TokenExpiredError on failure
  const decoded = tokenService.verifyRefreshToken(token);

  // Confirm the user still exists
  const user = await authService.getUserById(decoded.userId);

  // Issue new tokens (refresh token rotation)
  const newAccessToken = tokenService.generateAccessToken(user.id);
  const newRefreshToken = tokenService.generateRefreshToken(user.id);

  tokenService.setRefreshTokenCookie(res, newRefreshToken);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Token refreshed successfully.',
    data: { accessToken: newAccessToken },
  });
});

// ─── Get Current User ─────────────────────────────────────────────────────────

/**
 * GET /api/auth/me
 * Header: Authorization: Bearer <accessToken>
 *
 * Returns the authenticated user's profile.
 * `req.user` is attached by the `protect` middleware.
 */
const getCurrentUser = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    statusCode: 200,
    message: 'User profile fetched successfully.',
    data: { user: req.user },
  });
});

// ─── Forgot Password (stub) ───────────────────────────────────────────────────

/**
 * POST /api/auth/forgot-password
 * Body: { email }
 *
 * Stub — always returns success to prevent user enumeration.
 */
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const result = await authService.forgotPassword(email);

  return sendSuccess(res, {
    statusCode: 200,
    message: result.message,
  });
});

// ─── Google OAuth (placeholder) ───────────────────────────────────────────────

/**
 * GET /api/auth/google
 *
 * Placeholder — to be connected to Passport.js google-oauth20 strategy.
 */
const googleOAuth = asyncHandler(async (_req, res) => {
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Google OAuth is not yet configured. Coming soon.',
  });
});

module.exports = {
  register,
  login,
  logout,
  refreshToken,
  getCurrentUser,
  forgotPassword,
  googleOAuth,
};
