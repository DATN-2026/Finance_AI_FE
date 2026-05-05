// File: src/models/dashboardModel.js

/**
 * @typedef {Object} Period
 * @property {number} month
 * @property {number} year
 */

/**
 * @typedef {Object} BalancePeriod
 * @property {Period} period
 * @property {number} balance
 */

/**
 * @typedef {Object} SummaryItem
 * @property {number} amount
 * @property {number} previous_amount
 * @property {number} delta_amount
 * @property {number} change_percent
 * @property {string} trend - 'up' | 'down'
 * @property {boolean} comparable
 */

/**
 * @typedef {Object} SummaryResponse
 * @property {Period} period
 * @property {Period} previous_period
 * @property {SummaryItem} income
 * @property {SummaryItem} expenses
 * @property {SummaryItem} balance
 */

/**
 * @typedef {Object} CashflowPeriod
 * @property {Period} period
 * @property {number} income
 * @property {number} expenses
 */

/**
 * @typedef {Object} TransactionCategory
 * @property {string} id
 * @property {string} name
 * @property {string} type
 * @property {string} color
 * @property {string} icon
 */

/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {string} user_id
 * @property {TransactionCategory} category
 * @property {string} type
 * @property {string} amount
 * @property {string} description
 * @property {string} transaction_date
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} SpendingCategoryItem
 * @property {TransactionCategory} category
 * @property {number} total_expense
 * @property {number} percent
 */

/**
 * @typedef {Object} SpendingByCategoryResponse
 * @property {number} total_spending
 * @property {SpendingCategoryItem[]} categories
 */
