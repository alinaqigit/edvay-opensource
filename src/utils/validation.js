// src/utils/validation.js

/**
 * @file validation.js
 * @description Utility functions for form validation.
 */

/**
 * Validates if an email has a correct format.
 * @param {string} email - The email to validate.
 * @returns {boolean} - True if the email is valid, false otherwise.
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates if a password meets the minimum length requirement.
 * @param {string} password - The password to validate.
 * @param {number} minLength - The minimum required length.
 * @returns {boolean} - True if the password is valid, false otherwise.
 */
export const isPasswordStrongEnough = (password, minLength = 8) => {
  return password && password.length >= minLength;
};
