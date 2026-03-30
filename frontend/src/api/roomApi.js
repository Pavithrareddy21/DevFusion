import axiosInstance from "./axiosConfig";

export const getRoomsByHotelId = async (hotelId) => {
  const response = await axiosInstance.get(`/rooms/hotel/${hotelId}`);
  return response.data;
};

export const getRoomById = async (roomId) => {
  const response = await axiosInstance.get(`/rooms/${roomId}`);
  return response.data;
};

export const checkRoomAvailability = async ({
  hotelId,
  checkIn,
  checkOut,
  guests,
}) => {
  const response = await axiosInstance.get("/rooms/available", {
    params: {
      hotelId,
      checkIn,
      checkOut,
      guests,
    },
  });

  return response.data;
};