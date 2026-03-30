import {
  getAllHotels,
  getHotelById,
  searchHotels,
} from "../api/hotelApi";

export const getHotelsService = async (filters = {}) => {
  const response = await getAllHotels(filters);
  return Array.isArray(response) ? response : [];
};

export const getHotelDetailsService = async (hotelId) => {
  const response = await getHotelById(hotelId);
  return response;
};

export const searchHotelsService = async (searchData = {}) => {
  const response = await searchHotels(searchData);
  return Array.isArray(response) ? response : [];
};