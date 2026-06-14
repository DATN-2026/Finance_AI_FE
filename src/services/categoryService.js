// File: src/services/categoryService.js
import api from "./api";
import { formatCategoryList, formatCategory } from "../models/categoryModel";

const categoryService = {
  /**
   * Fetch categories with pagination and optional type filtering
   */
  getCategories: async (type = null, limit = 6, offset = 0) => {
    const params = { limit, offset };
    if (type) params.type = type;

    const response = await api.get("/categories/", { params });
    if (response.data.code === 1000) {
      return formatCategoryList(response.data);
    }
    throw response.data;
  },

  /**
   * Fetch all categories (no pagination)
   */
  getAllCategories: async (type = null) => {
    const params = { limit: 50 };
    if (type) params.type = type;
    const response = await api.get("/categories/", { params });
    if (response.data.code === 1000) {
      return formatCategoryList(response.data);
    }
    throw response.data;
  },

  /**
   * Create a new category
   */
  createCategory: async (categoryData) => {
    const response = await api.post("/categories/", categoryData);
    if (response.data.code === 1000) {
      return formatCategory(response.data.result);
    }
    throw response.data;
  },

  /**
   * Update an existing category
   */
  updateCategory: async (id, categoryData) => {
    const response = await api.put(`/categories/${id}/`, categoryData);
    if (response.data.code === 1000) {
      return formatCategory(response.data.result);
    }
    throw response.data;
  },

  /**
   * Delete a category
   */
  deleteCategory: async (id) => {
    const response = await api.delete(`/categories/${id}/`);
    if (response.data.code === 1000) {
      return true;
    }
    throw response.data;
  },
};

export default categoryService;
