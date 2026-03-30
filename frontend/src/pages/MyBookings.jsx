import React, { useEffect, useState } from "react";
import BookingCard from "../components/booking/BookingCard";
import Loader from "../components/common/Loader";
import {
  cancelBookingService,
  getMyBookingsService,
} from "../services/bookingService";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyBookingsService();
        setBookings(Array.isArray(response) ? response : []);
      } catch (err) {
        setError(
          err?.response?.data?.message || "Failed to load your bookings."
        );
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    try {
      setCancellingId(bookingId);
      setError("");

      await cancelBookingService(bookingId);

      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === bookingId
            ? {
                ...booking,
                bookingStatus: "CANCELLED",
                status: "CANCELLED",
              }
            : booking
        )
      );
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to cancel the booking."
      );
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return <Loader text="Loading your bookings..." />;
  }

  return (
    <section className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1>My Bookings</h1>
          <p>
            View your reservations, track booking status, and manage upcoming
            stays.
          </p>
        </div>

        {error && <div className="auth-alert error">{error}</div>}

        {!bookings.length ? (
          <div className="empty-state">
            <h3>No bookings yet</h3>
            <p>
              You have not made any reservations yet. Start exploring hotels and
              book your next stay.
            </p>
          </div>
        ) : (
          <div className="my-bookings-list">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={handleCancelBooking}
                cancelling={cancellingId === booking.id}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyBookings;