'use strict';

const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const { prisma } = require('../config/db');
const AppError = require('../utils/errors');
const asyncHandler = require('../utils/asyncHandler');

/**
 * protect — Guards routes that require a valid JWT access token.
 *
 * Reads the token from the `Authorization: Bearer <token>` header.
 * Verifies the token, fetches the user from the database, and attaches
 * the user object to `req.user` for downstream use.
 *
 * Throws:
 *   401 - Missing, invalid, or expired token
 *   401 - User tied to token no longer exists
 */
const protect = asyncHandler(async (req, _res, next) => {
  // ── 1. Extract token from Authorization header ──
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Access token is missing. Please log in.', 401);
  }

  const token = authHeader.split(' ')[1];

  // ── 2. Verify token (throws JsonWebTokenError / TokenExpiredError) ──
  const decoded = jwt.verify(token, env.jwt.accessSecret);

  // ── 3. Fetch user from DB to ensure they still exist ──
  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: {
      id: true,
      name: true,
      email: true,
      profilePicture: true,
      provider: true,
      travelPreferences: true,
      savedDestinations: true,
      language: true,
      darkMode: true,
      createdAt: true,
      updatedAt: true,
      // Intentionally exclude: password, googleId
    },
  });

  if (!user) {
    throw new AppError('The user belonging to this token no longer exists.', 401);
  }

  // ── 4. Attach user to request ──
  req.user = user;
  next();
});

module.exports = { protect };
