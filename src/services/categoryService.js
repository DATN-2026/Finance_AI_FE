// File: src/services/categoryService.js
import api from "./api";
import { formatCategoryList } from "../models/categoryModel";

const categoryService = {
  /**
   * Fetch all categories
   */
  getAllCategories: async () => {
    try {
      const response = await api.get("/categories/", { params: { limit: 50 } });
      if (response.data.code === 1000) {
        return formatCategoryList(response.data);
      }
      throw new Error(response.data.message || "Failed to fetch categories");
    } catch (error) {
      console.error("categoryService.getAllCategories error:", error);
      throw error;
    }
  },
};

export default categoryService;
