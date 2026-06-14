import api from "./api";

const unwrapResult = (response) => {
  if (response.data.code === 1000) {
    return response.data.result;
  }

  throw response.data;
};

const adminAiMonitorService = {
  getOverview: async (params) => {
    const response = await api.get("/chats/admin/monitor/overview/", { params });
    return unwrapResult(response);
  },

  getRequests: async (params) => {
    const response = await api.get("/chats/admin/monitor/requests/", { params });
    return unwrapResult(response);
  },

  getRequestById: async (messageId) => {
    const response = await api.get(`/chats/admin/monitor/requests/${messageId}/`);
    return unwrapResult(response);
  },

  getErrors: async (params) => {
    const response = await api.get("/chats/admin/monitor/errors/", { params });
    return unwrapResult(response);
  },

  deleteRequestLog: async (messageId) => {
    const response = await api.delete(`/chats/admin/monitor/requests/${messageId}/`);
    return unwrapResult(response);
  },
};

export default adminAiMonitorService;
