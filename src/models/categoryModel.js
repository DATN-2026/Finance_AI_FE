// File: src/models/categoryModel.js

/**
 * @typedef {Object} Category
 * @property {string} id
 * @property {string} name
 * @property {string} type - 'income' | 'expense'
 * @property {string} color
 * @property {string} icon
 * @property {number} transactionsCount
 */

/**
 * Mappers and formatters for Category data from Backend
 * @param {Object} data - Raw data from API
 * @returns {Category}
 */
export const formatCategory = (data) => {
  if (!data) return null;
  return {
    id: data.id,
    name: data.name,
    type: data.type,
    color: data.color || "#6366f1",
    icon: data.icon || "category",
    transactionsCount: data.transactions_count || 0,
  };
};

/**
 * @param {Object} response - API Response
 * @returns {{items: Category[], total: number}}
 */
export const formatCategoryList = (response) => {
  if (!response?.result?.items) return { items: [], total: 0 };
  return {
    items: response.result.items.map(formatCategory),
    total: response.result.meta.total,
  };
};
