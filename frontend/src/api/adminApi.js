import axiosInstance from "./axiosConfig";

/* ---------------- HOTEL ADMIN APIs ---------------- */

export const createHotel = async (payload) => {
  const response = await axiosInstance.post("/admin/hotels", payload);
  return response.data;
};

export const updateHotel = async (hotelId, payload) => {
  const response = await axiosInstance.put(`/admin/hotels/${hotelId}`, payload);
  return response.data;
};

export const deleteHotel = async (hotelId) => {
  const response = await axiosInstance.delete(`/admin/hotels/${hotelId}`);
  return response.data;
};

export const getAdminHotels = async () => {
  const response = await axiosInstance.get("/admin/hotels");
  return response.data;
};

/* ---------------- ROOM ADMIN APIs ---------------- */

export const createRoom = async (payload) => {
  const response = await axiosInstance.post("/admin/rooms", payload);
  return response.data;
};

export const updateRoom = async (roomId, payload) => {
  const response = await axiosInstance.put(`/admin/rooms/${roomId}`, payload);
  return response.data;
};

export const deleteRoom = async (roomId) => {
  const response = await axiosInstance.delete(`/admin/rooms/${roomId}`);
  return response.data;
};

export const getAdminRoomsByHotel = async (hotelId) => {
  const response = await axiosInstance.get(`/admin/rooms/hotel/${hotelId}`);
  return response.data;
};

/* ---------------- BOOKING ADMIN APIs ---------------- */

export const getAllBookingsForAdmin = async () => {
  const response = await axiosInstance.get("/admin/bookings");
  return response.data;
};

export const updateBookingStatus = async (bookingId, status) => {
  const response = await axiosInstance.put(
    `/admin/bookings/${bookingId}/status`,
    { status }
  );
  return response.data;
};