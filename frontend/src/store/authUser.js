import axios from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  isSigningUp: false,
  isLogginIn: false,
  isLoggingOut: false,
  isCheckingAuth: true,
  signup: async (credentials) => {
    set({ isSigningUp: true });
    try {
      const response = await axios.post("/api/v1/auth/signup", credentials);
      set({ user: response.data.user, isSigningUp: false });
      toast.success("Account created successful!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed!");
      set({ isSigningUp: false, user: null });
    }
  },
  login: async (credentials) => {
    set({ isLogginIn: true });
    try {
      const response = await axios.post("/api/v1/auth/login", credentials);
      set({ user: response.data.user, isLogginIn: false });
      toast.success("Logged in successfully");
    } catch (error) {
      set({ isLogginIn: false, user: null });
      toast.error(error.response?.data?.message || "Login failed!");
    }
  },
  logout: async () => {
    set({ isLoggingOut: true });
    try {
      await axios.post("/api/v1/auth/logout");
      set({ user: null, isLoggingOut: false });
      toast.success("You have logged out");
    } catch (error) {
      set({ isLoggingOut: false });
      toast.error(error.response?.data?.message || "Logout failed!");
    }
  },
  authCheck: async () => {
    set({ isCheckingAuth: true });
    try {
      const response = await axios.get("/api/v1/auth/authCheck");
      set({ user: response.data.user, isCheckingAuth: false });
    } catch (error) {
      set({ isCheckingAuth: false, user: null });
      // no need to set toast here as the toast msg will alway appear at restart after logout which is not good, so just check the state
    }
  },
}));

export default useAuthStore;
