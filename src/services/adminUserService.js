import api from "./api";

const unwrapResult = (response) => {
  if (response.data.code === 1000) {
    return response.data.result;
  }

  throw response.data;
};

const adminUserService = {
  getUsers: async (params) => {
    const response = await api.get("/users/", { params });
    return unwrapResult(response);
  },

  getUserById: async (userId, params) => {
    const response = await api.get(`/users/${userId}/`, { params });
    return unwrapResult(response);
  },

  updateUser: async (userId, payload) => {
    const response = await api.put(`/users/${userId}/`, payload);
    return unwrapResult(response);
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`/users/${userId}/`);
    return unwrapResult(response);
  },

  bulkStatus: async (payload) => {
    const response = await api.post("/users/bulk-status/", payload);
    return unwrapResult(response);
  },
};

export default adminUserService;
