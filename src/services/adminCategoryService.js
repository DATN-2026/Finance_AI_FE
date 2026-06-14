import api from "./api";

const unwrapResult = (response) => {
  if (response.data.code === 1000) {
    return response.data.result;
  }

  throw response.data;
};

const adminCategoryService = {
  getDefaultCategories: async (params) => {
    const response = await api.get("/admin/categories/defaults/", { params });
    return unwrapResult(response);
  },

  getDefaultCategoryById: async (categoryId) => {
    const response = await api.get(`/admin/categories/defaults/${categoryId}/`);
    return unwrapResult(response);
  },

  createDefaultCategory: async (payload) => {
    const response = await api.post("/admin/categories/defaults/", payload);
    return unwrapResult(response);
  },

  updateDefaultCategory: async (categoryId, payload) => {
    const response = await api.patch(`/admin/categories/defaults/${categoryId}/`, payload);
    return unwrapResult(response);
  },

  syncDefaultCategories: async (payload) => {
    const response = await api.post("/admin/categories/defaults/sync/", payload);
    return unwrapResult(response);
  },

  getUserCategories: async (params) => {
    const response = await api.get("/admin/categories/user-categories/", { params });
    return unwrapResult(response);
  },
};

export default adminCategoryService;
