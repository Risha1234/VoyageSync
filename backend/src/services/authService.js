'use strict';

const bcrypt = require('bcrypt');
const { prisma } = require('../config/db');
const AppError = require('../utils/errors');

/** Number of salt rounds for bcrypt — 12 is a good production balance. */
const SALT_ROUNDS = 12;

/** Safe user select — never expose password or googleId in responses. */
const SAFE_USER_SELECT = {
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
};

// ─── Register ─────────────────────────────────────────────────────────────────

/**
 * Create a new local user account.
 *
 * @param {{ name: string, email: string, password: string }} data
 * @returns {Promise<object>} Safe user object (no password)
 * @throws {AppError} 409 if the email is already registered
 */
async function registerUser({ name, email, password }) {
  // 1. Check for duplicate email (Prisma unique index would also catch this,
  //    but checking first gives us a cleaner, intentional error message)
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // 3. Create user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      provider: 'local',
    },
    select: SAFE_USER_SELECT,
  });

  return user;
}

// ─── Login ────────────────────────────────────────────────────────────────────

/**
 * Validate credentials and return the safe user object.
 *
 * Uses a generic error message regardless of whether the email or password
 * is wrong — avoids user enumeration attacks.
 *
 * @param {{ email: string, password: string }} data
 * @returns {Promise<object>} Safe user object
 * @throws {AppError} 401 if credentials are invalid
 */
async function loginUser({ email, password }) {
  // 1. Fetch user WITH password for comparison only
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.password) {
    // Generic message — don't reveal whether the email exists
    throw new AppError('Invalid email or password.', 401);
  }

  // 2. Compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  // 3. Return safe user (strip password and googleId)
  const { password: _pw, googleId: _gid, ...safeUser } = user;
  return safeUser;
}

// ─── Get Current User ─────────────────────────────────────────────────────────

/**
 * Fetch a user by ID, returning only safe fields.
 *
 * @param {string} userId
 * @returns {Promise<object>} Safe user object
 * @throws {AppError} 404 if user does not exist
 */
async function getUserById(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: SAFE_USER_SELECT,
  });

  if (!user) {
    throw new AppError('User not found.', 404);
  }

  return user;
}

// ─── Forgot Password (stub) ───────────────────────────────────────────────────

/**
 * Stub for forgot password flow.
 * To be implemented with email-sending service (e.g. SendGrid / Nodemailer).
 *
 * @param {string} _email
 */
async function forgotPassword(_email) {
  // TODO: Generate a password-reset token, persist it, and email the user.
  // For now, we intentionally return success to avoid user enumeration.
  return { message: 'If that email exists, a reset link has been sent.' };
}

// ─── Google OAuth (placeholder) ───────────────────────────────────────────────

/**
 * Upsert a user from Google OAuth payload.
 * To be implemented with Passport.js google-oauth20 strategy.
 *
 * @param {{ googleId: string, email: string, name: string, picture?: string }} profile
 */
async function handleGoogleOAuth({ googleId, email, name, picture }) {
  // TODO: Integrate with Passport.js / google-oauth20.
  const user = await prisma.user.upsert({
    where: { googleId },
    update: { name, profilePicture: picture },
    create: {
      googleId,
      email,
      name,
      profilePicture: picture,
      provider: 'google',
    },
    select: SAFE_USER_SELECT,
  });
  return user;
}

module.exports = {
  registerUser,
  loginUser,
  getUserById,
  forgotPassword,
  handleGoogleOAuth,
};
