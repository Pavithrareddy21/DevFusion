import axiosInstance from "./axiosConfig";

export const createBooking = async (payload) => {
  const response = await axiosInstance.post("/bookings", payload);
  return response.data;
};

export const getMyBookings = async () => {
  const response = await axiosInstance.get("/bookings/my");
  return response.data;
};

export const getBookingById = async (bookingId) => {
  const response = await axiosInstance.get(`/bookings/${bookingId}`);
  return response.data;
};

export const cancelBooking = async (bookingId) => {
  const response = await axiosInstance.put(`/bookings/${bookingId}/cancel`);
  return response.data;
};