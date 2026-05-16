// File: src/services/aiService.js
import api from "./api";

const aiService = {
  /**
   * Send a message to the AI assistant backend
   * @param {string} message - User message
   * @param {Array} history - Optional conversation history
   */
  chat: async (message, history = []) => {
    try {
      const response = await api.post("/ai/chat/", {
        message,
        history,
      });

      if (response.data.code === 1000) {
        return response.data.result;
      }
      throw response.data;
    } catch (error) {
      console.error("aiService.chat error:", error);
      throw error;
    }
  },

  /**
   * Clear chat history for the user (if managed by BE)
   */
  clearHistory: async () => {
    try {
      const response = await api.delete("/ai/chat/history/");
      return response.data.code === 1000;
    } catch (error) {
      console.error("aiService.clearHistory error:", error);
      throw error;
    }
  },
};

export default aiService;
