import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import env from '../config/env.js';

/**
 * Generate a JWT access token for authenticated users
 * @param {string} userId - The user's MongoDB ObjectId
 * @param {string} role - The user's role (borrower|lender|admin)
 * @returns {string} JWT access token
 */
export const generateAccessToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRY }
  );
};

/**
 * Generate a cryptographically secure refresh token
 * @returns {string} Hex-encoded random token
 */
export const generateRefreshToken = () => {
  return crypto.randomBytes(40).toString('hex');
};

/**
 * Verify and decode a JWT access token
 * @param {string} token - JWT token string
 * @returns {object} Decoded payload { id, role, iat, exp }
 * @throws {Error} TokenExpiredError or JsonWebTokenError (handled by errorHandler)
 */
export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.JWT_SECRET);
};

/**
 * Generate a token for email verification
 * @returns {string} Hex-encoded random token
 */
export const generateEmailVerificationToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Generate a token for password reset
 * @returns {string} Hex-encoded random token
 */
export const generatePasswordResetToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Hash a token using SHA-256 for secure storage in the database
 * @param {string} token - Raw token string
 * @returns {string} SHA-256 hash of the token
 */
export const hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};
