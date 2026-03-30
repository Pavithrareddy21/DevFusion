import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

/* Layouts */
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

/* Route Guards */
import ProtectedRoute from "../components/common/ProtectedRoute";
import AdminRoute from "../components/common/AdminRoute";

/* Public Pages */
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import HotelListing from "../pages/HotelListing";
import HotelDetails from "../pages/HotelDetails";
import NotFound from "../pages/NotFound";

/* User Pages */
import BookingPage from "../pages/BookingPage";
import MyBookings from "../pages/MyBookings";

/* Admin Pages */
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageHotels from "../pages/admin/ManageHotels";
import ManageRooms from "../pages/admin/ManageRooms";
import ManageBookings from "../pages/admin/ManageBookings";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Main website routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/hotels" element={<HotelListing />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />

        {/* Protected user routes */}
        <Route
          path="/booking/:roomId"
          element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Admin routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="hotels" element={<ManageHotels />} />
        <Route path="rooms" element={<ManageRooms />} />
        <Route path="bookings" element={<ManageBookings />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;