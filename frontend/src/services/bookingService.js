import {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
} from "../api/bookingApi";

export const createBookingService = async (payload) => {
  const response = await createBooking(payload);
  return response;
};

export const getMyBookingsService = async () => {
  const response = await getMyBookings();
  return Array.isArray(response) ? response : [];
};

export const getBookingDetailsService = async (bookingId) => {
  const response = await getBookingById(bookingId);
  return response;
};

export const cancelBookingService = async (bookingId) => {
  const response = await cancelBooking(bookingId);
  return response;
};