import api from "./api";

const unwrapResult = (response) => {
  if (response.data.code === 1000) {
    return response.data.result;
  }

  throw response.data;
};

const adminDashboardService = {
  getOverview: async (params) => {
    const response = await api.get("/admin/dashboard/overview/", { params });
    return unwrapResult(response);
  },

  getUserGrowth: async (params) => {
    const response = await api.get("/admin/dashboard/user-growth/", { params });
    return unwrapResult(response);
  },

  getFinancialTrend: async (params) => {
    const response = await api.get("/admin/dashboard/financial-trend/", { params });
    return unwrapResult(response);
  },

  getTopUsers: async (params) => {
    const response = await api.get("/admin/dashboard/top-users/", { params });
    return unwrapResult(response);
  },
};

export default adminDashboardService;
