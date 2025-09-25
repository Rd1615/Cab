import { create } from "zustand";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useCarStore = create((set, get) => ({
  carList: [],
  driverCars: [],
  carbyDriver_ID: null,
  currentCar: null,

  // Fetch all cars
  getAllCar: async () => {
    try {
      const res = await axiosInstance.get("cars/");
      set({ carList: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch car list");
      console.log("error in getCar Store ", error);
    }
  },

getcarByDriverId: async () => {
  try {
    const { authUser } = useAuthStore.getState();
    if (!authUser?.id) {
      toast.error("User not logged in");
      return [];
    }

    const res = await axiosInstance.post("cars/car-by-driverid", { driver_id: authUser.id });
    console.log("📌 Cars fetched by driver_id:", res.data);

    // Store *only this driver's cars* in driverCars
    set({ driverCars: Array.isArray(res.data) ? res.data : [res.data] });
    return res.data;
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to fetch car list by Driver_id");
    console.log("error in getcarByDriverId Store ", error);
    set({ driverCars: [] });
    return [];
  }
},

addNewCar: async ({ car }) => {
    try {
      // ✅ Get current logged-in user from auth store
      const { authUser } = useAuthStore.getState();
      if (!authUser) throw new Error("No authenticated user found");

      // Include driver_id in car object
      const carWithDriver = { ...car, driver_id: authUser.id };

      await axiosInstance.post("cars/add-car", carWithDriver);
      get().getAllCar();
      toast.success("Car added successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add new car");
      console.log("error in addNewCar Store ", error);
    }
  },

  // Update car
  updateCar: async (car) => {
    try {
      await axiosInstance.put("cars/update-car", car);
      get().getAllCar();
      toast.success("Car details updated successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update car");
      console.log("error in updateCar Store ", error);
    }
  },

  // Toggle car status
  carStatusChange: async (id) => {
    try {
      await axiosInstance.put("cars/update-car-status", { id });
      get().getAllCar();
      toast.success("Car status updated successfully");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to change car status"
      );
      console.log("error in carStatusChange Store ", error);
    }
  },

  // Delete car
  deleteCar: async (id) => {
    try {
      await axiosInstance.put("cars/delete-car", { id });
      get().getAllCar();
      toast.success("Car deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete car");
      console.log("error in deleteCar Store ", error);
    }
  },
}));
