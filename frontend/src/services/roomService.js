import {
  getRoomsByHotelId,
  getRoomById,
  checkRoomAvailability,
} from "../api/roomApi";

export const getRoomsByHotelService = async (hotelId) => {
  const response = await getRoomsByHotelId(hotelId);
  return Array.isArray(response) ? response : [];
};

export const getRoomDetailsService = async (roomId) => {
  const response = await getRoomById(roomId);
  return response;
};

export const checkRoomAvailabilityService = async (payload) => {
  const response = await checkRoomAvailability(payload);
  return Array.isArray(response) ? response : [];
};