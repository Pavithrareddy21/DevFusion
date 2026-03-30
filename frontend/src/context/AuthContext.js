import React, { createContext, useEffect, useMemo, useState } from "react";
import { loginService, registerService } from "../services/authService";
import { storage } from "../utils/storage";

export const AuthContext = createContext();

const normalizeUser = (response) => {
  if (!response) return null;
  if (response.user) return response.user;
  if (response.userId || response.email) {
    return {
      id: response.userId || response.id,
      name: response.name,
      email: response.email,
      role: response.role,
    };
  }
  return response;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(storage.getUser());
  const [token, setToken] = useState(storage.getToken() || "");
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!token;

  useEffect(() => {
    try {
      const savedUser = storage.getUser();
      const savedToken = storage.getToken();
      if (savedUser && savedToken) {
        setUser(savedUser);
        setToken(savedToken);
      }
    } catch {
      storage.clearAuth();
      setUser(null);
      setToken("");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    const response = await loginService(credentials);
    const authToken = response?.token;
    const authUser = normalizeUser(response);
    if (!authToken || !authUser) throw new Error("Invalid login response from server");
    storage.setToken(authToken);
    storage.setUser(authUser);
    setToken(authToken);
    setUser(authUser);
    return { ...response, user: authUser };
  };

  const register = async (payload) => {
    const response = await registerService(payload);
    const authUser = normalizeUser(response);
    if (response?.token && authUser) {
      storage.setToken(response.token);
      storage.setUser(authUser);
      setToken(response.token);
      setUser(authUser);
    }
    return { ...response, user: authUser };
  };

  const logout = () => {
    storage.clearAuth();
    setToken("");
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    storage.setUser(updatedUser);
  };

  const value = useMemo(() => ({ user, token, loading, isAuthenticated, login, register, logout, updateUser }), [user, token, loading, isAuthenticated]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
