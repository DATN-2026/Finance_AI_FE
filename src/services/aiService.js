// File: src/services/aiService.js
import api from "./api";

const aiService = {
  /**
   * Send a message to the AI assistant backend
   * @param {string} message - User message
   * @param {Array} history - Optional conversation history
   */
  chat: async (message, _history = []) => {
    try {
      const response = await api.post("/chats/parse/commit/", {
        message,
        // history,
      }, {
        timeout: 60000 // Increase timeout to 60s for AI responses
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
   * Fetch chat history for the user
   * @param {number} limit
   * @param {number} offset
   */
  getHistory: async (limit = 20, offset = 0) => {
    try {
      const response = await api.get("/chats/history/", {
        params: { limit, offset },
      });
      if (response.data.code === 1000) {
        return response.data.result;
      }
      throw response.data;
    } catch (error) {
      console.error("aiService.getHistory error:", error);
      throw error;
    }
  },

  /**
   * Clear chat history for the user (if managed by BE)
   */
  clearHistory: async () => {
    try {
      const response = await api.delete("/chats/history/clear/");
      if (response.data.code === 1000) {
        return response.data.result;
      }
      throw response.data;
    } catch (error) {
      console.error("aiService.clearHistory error:", error);
      throw error;
    }
  },
};

export default aiService;
