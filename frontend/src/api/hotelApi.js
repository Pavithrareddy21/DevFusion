import axiosInstance from "./axiosConfig";

export const getAllHotels = async (params = {}) => {
  const response = await axiosInstance.get("/hotels", { params });
  return response.data;
};

export const getHotelById = async (hotelId) => {
  const response = await axiosInstance.get(`/hotels/${hotelId}`);
  return response.data;
};

export const searchHotels = async ({
  city,
  checkIn,
  checkOut,
  guests,
  minPrice,
  maxPrice,
  amenities,
}) => {
  const response = await axiosInstance.get("/hotels/search", {
    params: {
      city,
      checkIn,
      checkOut,
      guests,
      minPrice,
      maxPrice,
      amenities,
    },
  });

  return response.data;
};