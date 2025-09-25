import { create } from "zustand";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

export const useAuthStore = create((set,get) => ({
  authUser: null,
  drivers: [],
  isSigningUp: false,
  isLoggingIn: false,
  loading: true, // ✅ loading state for initial check

  // ✅ Check if user is still logged in (from cookie)
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data, loading: false });
    } catch (error) {
      set({ authUser: null, loading: false });
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);

      // ✅ Save only the user object
      set({ authUser: res.data.user });

      toast.success("Account created successfully");
      return res.data.user; // return user for navigation
    } catch (error) {
      toast.error(error?.response?.data?.message || "Signup failed");
      throw error;
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);

      // ✅ Save only the user object
      set({ authUser: res.data.user });

      toast.success("Welcome back! Logged in successfully");
      return res.data.user; // return user for navigation
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
      throw error;
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed");
    }
  },

  getDriver: async () => {
    try {
      const res = await axiosInstance.get("/auth/driver");
      console.log(res)
      set({ drivers: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Fetch driver failed");
    }
  },

  blockDriver: async (id) => {
    try {
      const res = await axiosInstance.put("/auth/block-driver", { id });

      // ✅ Use backend message directly
      toast.success(res.data.message);

      await get().getDriver();
    } catch (error) {
      console.error("Block error:", error);
      toast.error(
        error?.response?.data?.message || "Failed to update driver block status"
      );
    }
  },

addLicense: async (license) => {
  try {
    const { authUser } = get();
    if (!authUser?.id) {
      toast.error("User not logged in");
      return null;
    }

    // ✅ Match backend’s expected keys
    const payload = {
      id: authUser.id,
      license: license.license,
    }; 

    console.log("📌 Payload sending to backend:", payload);

    const res = await axiosInstance.post("/auth/driver-license", payload);

    // If backend later returns updated user, you can set it
    // set({ authUser: { ...authUser, license: payload.license } });

    toast.success(res.data?.message || "Driving License added successfully");
    return res.data;
  } catch (error) {
    console.error("🚨 Add License error:", error.response?.data || error.message);
    toast.error(error?.response?.data?.message || "Failed to update Driving License");
    return null;
  }
},

edituserById: async (fullName, email, phone, city) => {
  try {
    const { authUser } = get();
    if (!authUser?.id) {
      toast.error("User not logged in");
      return null;
    }

    const payload = {
      id: authUser.id,
      fullName,
      email,
      phone,
      city
    }; 

    console.log("📌 Payload sending to backend:", payload);
    const res = await axiosInstance.put("/auth/edit-user", payload);

    toast.success(res.data?.message || "user Edit successfully");
  } catch (error) {
    
  }
}

}));
