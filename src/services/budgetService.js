// File: src/services/budgetService.js
import api from "./api";
import { formatBudgetList, formatBudgetOverview } from "../models/budgetModel";

const budgetService = {
  /**
   * Fetch budgets with filters
   * @param {number} month 
   * @param {number} year 
   * @param {number} limit 
   * @param {number} offset 
   */
  getBudgets: async (month, year, limit = 6, offset = 0) => {
    const response = await api.get("/budgets/", { params: { month, year, limit, offset } });
    if (response.data.code === 1000) {
      return formatBudgetList(response.data);
    }
    throw response.data;
  },

  /**
   * Fetch budget overview
   * @param {number} month 
   * @param {number} year 
   */
  getOverview: async (month, year) => {
    const response = await api.get("/budgets/overview/", { params: { month, year } });
    if (response.data.code === 1000) {
      return formatBudgetOverview(response.data.result);
    }
    throw response.data;
  },

  /**
   * Fetch a single budget by ID
   * @param {string} id 
   */
  getBudgetById: async (id) => {
    const response = await api.get(`/budgets/${id}/`);
    if (response.data.code === 1000) {
      return response.data.result;
    }
    throw response.data;
  },

  /**
   * Create a new budget
   * @param {object} budgetData 
   */
  createBudget: async (budgetData) => {
    const response = await api.post("/budgets/", budgetData);
    if (response.data.code === 1000) {
      return response.data.result;
    }
    // Throw the whole data object so the component can parse structured messages
    throw response.data;
  },

  /**
   * Update an existing budget
   * @param {string} id 
   * @param {object} budgetData 
   */
  updateBudget: async (id, budgetData) => {
    const response = await api.put(`/budgets/${id}/`, budgetData);
    if (response.data.code === 1000) {
      return response.data.result;
    }
    throw response.data;
  },

  /**
   * Delete a budget by ID
   * @param {string} id 
   */
  deleteBudget: async (id) => {
    const response = await api.delete(`/budgets/${id}/`);
    if (response.data.code === 1000) {
      return true;
    }
    throw response.data;
  }
};

export default budgetService;
