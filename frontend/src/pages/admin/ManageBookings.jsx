import React, { useEffect, useState } from "react";
import BookingTable from "../../components/admin/BookingTable";
import {
  getAllBookingsForAdmin,
  updateBookingStatus,
} from "../../api/adminApi";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllBookingsForAdmin();
      setBookings(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load bookings.");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (bookingId, status) => {
    try {
      setUpdatingId(bookingId);
      setError("");

      const updatedBooking = await updateBookingStatus(bookingId, status);

      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === bookingId
            ? { ...booking, ...updatedBooking, bookingStatus: status, status }
            : booking
        )
      );
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to update booking status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section>
      <div className="page-header">
        <h1>Manage Bookings</h1>
        <p>Track reservations, review statuses, and update booking records.</p>
      </div>

      {error && <div className="auth-alert error">{error}</div>}

      <BookingTable
        bookings={bookings}
        loading={loading}
        onStatusChange={handleStatusChange}
        updatingId={updatingId}
      />
    </section>
  );
};

export default ManageBookings;