// File: src/models/transactionModel.js
import { formatCategory } from "./categoryModel";
import { formatVND, formatDate } from "../utils/format";

/**
 * @typedef {Object} TransactionStyles
 * @property {Object} iconContainer
 * @property {Object} categoryBadge
 */

/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {number} amount
 * @property {string} formattedAmount
 * @property {string} amountClass
 * @property {import("./categoryModel").Category} category
 * @property {string} type
 * @property {string} description
 * @property {string} date
 * @property {string} rawDate
 * @property {string} icon
 * @property {TransactionStyles} styles
 */

/**
 * Mappers and formatters for Transaction data from Backend
 * @param {Object} data
 * @returns {Transaction}
 */
export const formatTransaction = (data) => {
  if (!data) return null;
  
  const category = formatCategory(data.category);
  const baseColor = category?.color || (data.type === "income" ? "#10b981" : "#ef4444");

  return {
    id: data.id,
    amount: parseFloat(data.amount),
    formattedAmount: formatVND(data.amount, data.type),
    amountClass:
      data.type === "income"
        ? "text-emerald-600 dark:text-emerald-400"
        : "text-rose-600 dark:text-rose-400",
    category: category,
    type: data.type,
    description: data.description,
    date: formatDate(data.transaction_date),
    rawDate: data.transaction_date,
    icon: category?.icon || (data.type === "income" ? "add_circle" : "remove_circle"),
    styles: {
      iconContainer: {
        backgroundColor: `${baseColor}15`,
        color: baseColor,
      },
      categoryBadge: {
        backgroundColor: `${baseColor}25`,
        color: baseColor,
      }
    }
  };
};

/**
 * @param {Object} response
 * @returns {{items: Transaction[], meta: Object}}
 */
export const formatTransactionList = (response) => {
  if (!response?.result?.items) return { items: [], meta: {} };
  return {
    items: response.result.items.map(formatTransaction),
    meta: response.result.meta,
  };
};
