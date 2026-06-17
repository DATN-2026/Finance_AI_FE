import api from "./api";

let userCache = null;
let userPromise = null;

const authService = {
  login: async (email, password) => {
    const response = await api.post("/auth/login/", { email, password });

    if (response.data.code === 1000) {
      const { accessToken, refreshToken, user } = response.data.result;

      localStorage.setItem("accessToken", accessToken);
      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }
      localStorage.setItem("user", JSON.stringify(user));

      // Update cache on login
      userCache = user;

      // Notify app of auth state change
      window.dispatchEvent(new Event("auth-change"));

      return response.data.result;
    } else {
      throw response.data;
    }
  },

  register: async (name, email, password) => {
    const response = await api.post("/auth/register/", { name, email, password });
    if (response.data.code === 1000) {
      return response.data.result;
    } else {
      throw response.data;
    }
  },

  forgotPassword: async (email) => {
    const response = await api.post("/auth/forgot-password/", { email });
    if (response.data.code === 1000) {
      return response.data.result;
    }
    throw response.data;
  },

  logout: async () => {
    try {
      await api.post("/auth/logout/", {});
    } finally {
      // Clear cache and storage
      userCache = null;
      userPromise = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("auth-change"));
      window.location.replace("/");
    }
  },

  getCurrentUser: async () => {
    // 1. Return cached user if available
    if (userCache) return userCache;

    // 2. If a request is already in progress, return the same promise
    if (userPromise) return userPromise;

    // 3. Otherwise, create a new request and cache the promise
    userPromise = api
      .get("/users/me/")
      .then((response) => {
        userPromise = null; // Reset promise once done
        if (response.data.code === 1000) {
          userCache = response.data.result; // Cache result
          return userCache;
        }
        throw response.data;
      })
      .catch((err) => {
        userPromise = null; // Reset promise on error so we can try again
        throw err;
      });

    return userPromise;
  },

  // Helper to clear cache manually if needed (e.g. after profile update)
  clearUserCache: () => {
    userCache = null;
  },
};

export default authService;
