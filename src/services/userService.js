import api from "./api";
import { User, UpdateUserRequest } from "../models/userModel";
import authService from "./authService";

const userService = {
  updateUser: async (userId, data) => {
    const payload = new UpdateUserRequest(data);
    
    // Clean up undefined properties to avoid sending empty fields
    const cleanPayload = Object.fromEntries(
      Object.entries(payload).filter(([_, v]) => v !== undefined && v !== "")
    );

    const response = await api.put(`/users/${userId}/`, cleanPayload);

    if (response.data.code === 1000) {
      const updatedUser = new User(response.data.result);
      // Clear auth cache so that next fetch retrieves the latest user data
      authService.clearUserCache();
      return updatedUser;
    } else {
      throw response.data;
    }
  }
};

export default userService;
