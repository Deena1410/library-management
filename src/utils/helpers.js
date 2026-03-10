/**
 * Format a date string into a readable format
 * @param {string} dateString - ISO date string (YYYY-MM-DD)
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date or 'N/A'
 */
export const formatDate = (dateString, options = { year: 'numeric', month: 'short', day: 'numeric' }) => {
  if (!dateString) return 'N/A';
  try {
    return new Date(dateString).toLocaleDateString(undefined, options);
  } catch {
    return 'Invalid Date';
  }
};

/**
 * Calculate days between two dates
 * @param {string|Date} startDate
 * @param {string|Date} endDate
 * @returns {number} Number of days difference
 */
export const daysBetween = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = end - start;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Calculate late fee for overdue book
 * @param {string} dueDate - Due date string
 * @param {number} ratePerDay - Fee per day
 * @returns {number} Late fee amount
 */
export const calculateLateFee = (dueDate, ratePerDay = 1.0) => {
  const today = new Date();
  const due = new Date(dueDate);
  if (today <= due) return 0;
  const daysOverdue = Math.ceil((today - due) / (1000 * 60 * 60 * 24));
  return daysOverdue * ratePerDay;
};

/**
 * Truncate a string with ellipsis
 * @param {string} str - Input string
 * @param {number} length - Max length
 * @returns {string} Truncated string
 */
export const truncate = (str, length = 50) => {
  if (!str) return '';
  return str.length > length ? str.substring(0, length) + '…' : str;
};

/**
 * Generate a placeholder cover URL based on title
 * @param {string} title - Book title
 * @returns {string} Placeholder image URL
 */
export const getPlaceholderCover = (title) => {
  const slug = title.substring(0, 10).replace(/\s+/g, '+');
  return `https://placehold.co/150x220/6c757d/white?text=${slug}`;
};