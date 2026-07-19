'use strict';

const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

// ─── Constants ────────────────────────────────────────────────────────────────

/** Refresh token cookie name */
const REFRESH_COOKIE_NAME = 'voyagesync_refresh_token';

/**
 * Milliseconds for 7 days — used for cookie maxAge.
 * Derived from the human-readable JWT expiry string "7d".
 */
const REFRESH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

// ─── Token generation ─────────────────────────────────────────────────────────

/**
 * Generate a short-lived JWT access token.
 * Includes only the minimal payload needed (userId).
 *
 * @param   {string} userId
 * @returns {string} signed JWT
 */
function generateAccessToken(userId) {
  return jwt.sign(
    { userId },
    env.jwt.accessSecret,
    { expiresIn: env.jwt.accessExpiresIn }
  );
}

/**
 * Generate a long-lived JWT refresh token.
 * Stored in an HttpOnly cookie — not returned in the JSON body.
 *
 * @param   {string} userId
 * @returns {string} signed JWT
 */
function generateRefreshToken(userId) {
  return jwt.sign(
    { userId },
    env.jwt.refreshSecret,
    { expiresIn: env.jwt.refreshExpiresIn }
  );
}

// ─── Token verification ───────────────────────────────────────────────────────

/**
 * Verify and decode an access token.
 * Throws JsonWebTokenError or TokenExpiredError on failure.
 *
 * @param   {string} token
 * @returns {{ userId: string }}
 */
function verifyAccessToken(token) {
  return jwt.verify(token, env.jwt.accessSecret);
}

/**
 * Verify and decode a refresh token.
 * Throws JsonWebTokenError or TokenExpiredError on failure.
 *
 * @param   {string} token
 * @returns {{ userId: string }}
 */
function verifyRefreshToken(token) {
  return jwt.verify(token, env.jwt.refreshSecret);
}

// ─── Cookie helpers ───────────────────────────────────────────────────────────

/**
 * Attach the refresh token as an HttpOnly, SameSite=Strict cookie.
 *
 * @param {import('express').Response} res
 * @param {string} refreshToken
 */
function setRefreshTokenCookie(res, refreshToken) {
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    secure: env.cookie.secure,          // true in production (HTTPS)
    sameSite: 'strict',
    maxAge: REFRESH_COOKIE_MAX_AGE_MS,
    path: '/api/auth',                  // scope cookie to auth routes only
  });
}

/**
 * Clear the refresh token cookie (used during logout).
 *
 * @param {import('express').Response} res
 */
function clearRefreshTokenCookie(res) {
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.cookie.secure,
    sameSite: 'strict',
    path: '/api/auth',
  });
}

/**
 * Extract the refresh token from the request cookies.
 *
 * @param   {import('express').Request} req
 * @returns {string | undefined}
 */
function getRefreshTokenFromCookie(req) {
  return req.cookies?.[REFRESH_COOKIE_NAME];
}

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = {
  REFRESH_COOKIE_NAME,
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
  getRefreshTokenFromCookie,
};
