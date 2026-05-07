// File: src/utils/error.js

/**
 * Parses an error object from Axios or a manual throw and returns a user-friendly string.
 * Handles: 
 * 1. Field-specific validation errors: { message: { amount: ["..."] } }
 * 2. String messages: { message: "..." }
 * 3. Generic Axios errors or network errors
 * 
 * @param {any} error - The error object to parse
 * @param {string} fallback - Fallback message if parsing fails
 * @returns {string}
 */
export const parseError = (error, fallback = "An unexpected error occurred") => {
  if (!error) return fallback;

  // 1. If error is already a string
  if (typeof error === "string") return error;

  // 2. Check for response data (Axios structure or our manual throw)
  const responseData = error.response?.data || error;

  if (responseData && responseData.message) {
    const message = responseData.message;

    // Handle field-specific error object: { amount: ["..."], category: ["..."] }
    if (typeof message === "object" && !Array.isArray(message)) {
      return Object.values(message)
        .map((msgs) => (Array.isArray(msgs) ? msgs.join(", ") : msgs))
        .join(" | ");
    }

    // Handle array or string message
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string") return message;
  }

  // 3. Fallback to standard Error message or the provided fallback
  return error.message || fallback;
};
