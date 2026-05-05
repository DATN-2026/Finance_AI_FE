// File: src/services/transactionService.js
import api from "./api";
import { formatTransactionList } from "../models/transactionModel";

const transactionService = {
  /**
   * Fetch list of transactions with filters and pagination
   */
  getTransactions: async (params = {}) => {
    try {
      // Clean up empty params
      const queryParams = Object.keys(params).reduce((acc, key) => {
        if (params[key] !== "" && params[key] !== null && params[key] !== undefined) {
          acc[key] = params[key];
        }
        return acc;
      }, {});

      const response = await api.get("/transactions/", { params: queryParams });
      if (response.data.code === 1000) {
        return formatTransactionList(response.data);
      }
      throw new Error(response.data.message || "Failed to fetch transactions");
    } catch (error) {
      console.error("transactionService.getTransactions error:", error);
      throw error;
    }
  },

  /**
   * Create a new transaction
   */
  createTransaction: async (transactionData) => {
    try {
      const response = await api.post("/transactions/", transactionData);
      if (response.data.code === 1000) {
        return response.data.result;
      }
      throw new Error(response.data.message || "Failed to create transaction");
    } catch (error) {
      console.error("transactionService.createTransaction error:", error);
      throw error;
    }
  },

  /**
   * Update an existing transaction
   */
  updateTransaction: async (id, transactionData) => {
    try {
      const response = await api.put(`/transactions/${id}/`, transactionData);
      if (response.data.code === 1000) {
        return response.data.result;
      }
      throw new Error(response.data.message || "Failed to update transaction");
    } catch (error) {
      console.error("transactionService.updateTransaction error:", error);
      throw error;
    }
  },

  /**
   * Fetch a single transaction by ID
   */
  getTransactionById: async (id) => {
    try {
      const response = await api.get(`/transactions/${id}/`);
      if (response.data.code === 1000) {
        return response.data.result;
      }
      throw new Error(response.data.message || "Failed to fetch transaction details");
    } catch (error) {
      console.error("transactionService.getTransactionById error:", error);
      throw error;
    }
  },

  /**
   * Delete a transaction by ID
   */
  deleteTransaction: async (id) => {
    try {
      const response = await api.delete(`/transactions/${id}/`);
      if (response.data.code === 1000) {
        return true;
      }
      throw new Error(response.data.message || "Failed to delete transaction");
    } catch (error) {
      console.error("transactionService.deleteTransaction error:", error);
      throw error;
    }
  },
};

export default transactionService;
