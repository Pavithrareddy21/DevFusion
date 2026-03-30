import {
  loginUser,
  registerUser,
  getCurrentUserProfile,
} from "../api/authApi";

export const loginService = async (credentials) => {
  const response = await loginUser(credentials);
  return response;
};

export const registerService = async (payload) => {
  const response = await registerUser(payload);
  return response;
};

export const getCurrentUserService = async () => {
  const response = await getCurrentUserProfile();
  return response;
};