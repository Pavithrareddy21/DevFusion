import axiosInstance from "./axiosConfig";

export const registerUser = async (payload) => {
  const response = await axiosInstance.post("/auth/register", payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await axiosInstance.post("/auth/login", payload);
  return response.data;
};

export const getCurrentUserProfile = async () => {
  const response = await axiosInstance.get("/auth/me");
  return response.data;
};