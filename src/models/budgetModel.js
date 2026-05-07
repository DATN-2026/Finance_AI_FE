// File: src/models/budgetModel.js

/**
 * @typedef {Object} Budget
 * @property {string} id
 * @property {number} amount
 * @property {number} spent_amount
 * @property {string} percent
 * @property {string} status - 'safe' | 'warning' | 'over'
 * @property {number} month
 * @property {number} year
 * @property {Object} category
 */

/**
 * Format a single budget item from backend
 * @param {Object} data 
 */
export const formatBudget = (data) => {
  if (!data) return null;
  return {
    id: data.id,
    amount: data.amount || 0,
    spent_amount: data.spent_amount || 0,
    percent: data.percent || "0",
    status: data.status || "safe",
    month: data.month,
    year: data.year,
    category: data.category || {},
  };
};

/**
 * Format a list of budgets from backend
 * @param {Object} responseData 
 */
export const formatBudgetList = (responseData) => {
  if (!responseData || !responseData.result) return { items: [], meta: {} };
  
  return {
    items: (responseData.result.items || []).map(formatBudget),
    meta: responseData.result.meta || {
      total: 0,
      limit: 6,
      offset: 0,
      total_pages: 0,
    },
  };
};

/**
 * Format budget overview from backend
 * @param {Object} data 
 */
export const formatBudgetOverview = (data) => {
  if (!data) return null;
  return {
    total_budget: data.total_budget || 0,
    total_spent: data.total_spent || 0,
    remaining: data.remaining || 0,
    usage_percent: data.usage_percent || 0,
    over_budget_categories_count: data.over_budget_categories_count || 0,
  };
};
