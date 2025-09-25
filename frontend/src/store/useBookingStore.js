import { create } from "zustand";
import axiosInstance from "../lib/axios";

export const useBookingStore = create((set) => ({
  bookingDetail: null,   // ✅ start with null to know when it's "not loaded"
  loading: false,        // ✅ track loading state
  error: null,           // ✅ track error state

  setBookingDetail: async (data) => {
    try {
      set({ loading: true, error: null });
      await axiosInstance.post("/booking/add", data);
      set({ bookingDetail: data, loading: false });
      console.log("Booking Details set successfully");
    } catch (error) {
      set({ error: error?.response?.data?.message || "Booking details set failed", loading: false });
      console.error(error);
    }
  },

  getBookingDetail: async () => {
    try {
      set({ loading: true, error: null });
      const response = await axiosInstance.get("/booking/getBookingDetails");
      set({ bookingDetail: response.data.data, loading: false });
      console.log("Booking Details fetched successfully");
    } catch (error) {
      set({ error: error?.response?.data?.message || "Fetching booking details failed", loading: false });
      console.error(error);
    }
  }
}));
