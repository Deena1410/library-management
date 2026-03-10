/**
 * Generate a new ID for an array of objects with numeric IDs
 * @param {Array} arr - Array of objects with an 'id' property
 * @returns {number} New unique ID
 */
export const generateId = (arr) => {
  return arr.length > 0 ? Math.max(...arr.map(item => item.id)) + 1 : 1;
};