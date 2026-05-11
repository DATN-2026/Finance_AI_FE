// File: src/models/categoryModel.js

/**
 * @typedef {Object} Category
 * @property {string} id
 * @property {string} name
 * @property {string} type - 'income' | 'expense'
 * @property {string} color
 * @property {string} icon
 * @property {number} transactionsCount
 * @property {string} colorId - Added for UI color mapping (blue, emerald, etc.)
 */

// Helper to map hex colors back to our UI color IDs
// Includes common backend variations to ensure correct frontend styling
const mapHexToColorId = (hex) => {
  if (!hex) return "blue";
  const h = hex.toLowerCase();
  
  const mapping = {
    "#0058be": "blue",
    "#4d96ff": "blue", // Backend variation
    "#10b981": "emerald",
    "#ef4444": "red",
    "#ff6b6b": "red", // Backend variation
    "#f97316": "orange",
    "#9333ea": "purple",
    "#8b5cf6": "purple",
    "#14b8a6": "teal",
    "#d97706": "amber",
    "#f59e0b": "amber",
    "#16a34a": "green",
    "#ec4899": "pink",
    "#06b6d4": "cyan",
    "#84cc16": "lime",
  };
  
  return mapping[h] || "blue";
};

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
    colorId: mapHexToColorId(data.color), // Keep for Categories.jsx styling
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
    total: response?.result?.meta?.total || response?.result?.items?.length || 0,
    totalPages: response?.result?.meta?.total_pages || 1,
  };
};
