// File: src/services/dashboardService.js
import api from "./api";

const dashboardService = {
  getBalance: async (month, year) => {
    const response = await api.get("/balance/", { params: { month, year } });
    return response.data.result;
  },

  getSummary: async (month, year) => {
    const response = await api.get("/summary/", { params: { month, year } });
    return response.data.result;
  },

  getCashflow: async (month, year) => {
    const response = await api.get("/cashflow/", { params: { month, year } });
    return response.data.result;
  },

  getRecentTransactions: async (month, year) => {
    const response = await api.get("/recent-transactions/", { params: { month, year } });
    return response.data.result;
  },

  getSpendingByCategory: async (month, year) => {
    const response = await api.get("/spending-by-category/", { params: { month, year } });
    return response.data.result;
  },

  getBudgets: async (month, year, limit = 3) => {
    const response = await api.get("/budgets/", { params: { month, year, limit } });
    return response.data.result;
  },

  getFinancialHealthScore: async (month, year) => {
    const response = await api.get("/financial-health-score/", { params: { month, year } });
    return response.data.result;
  },
};

export default dashboardService;
