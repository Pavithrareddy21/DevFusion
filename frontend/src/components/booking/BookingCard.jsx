import React from "react";

const BookingCard = ({ booking, onCancel, cancelling = false }) => {
  const canCancel =
    booking?.bookingStatus === "CONFIRMED" ||
    booking?.status === "CONFIRMED";

  const status =
    booking?.bookingStatus || booking?.status || "PENDING";

  return (
    <div className="booking-card">
      <div className="booking-card-top">
        <div>
          <h3 className="booking-card-title">
            {booking?.hotelName || booking?.hotel?.name || "Hotel Booking"}
          </h3>
          <p className="booking-card-subtitle">
            {booking?.roomType || booking?.room?.type || "Room"} • Booking ID:{" "}
            {booking?.id}
          </p>
        </div>

        <span className={`booking-status status-${status.toLowerCase()}`}>
          {status}
        </span>
      </div>

      <div className="booking-card-grid">
        <div className="booking-info-box">
          <span>Check-in</span>
          <strong>{booking?.checkInDate || booking?.checkIn || "-"}</strong>
        </div>

        <div className="booking-info-box">
          <span>Check-out</span>
          <strong>{booking?.checkOutDate || booking?.checkOut || "-"}</strong>
        </div>

        <div className="booking-info-box">
          <span>Guests</span>
          <strong>{booking?.guests || 1}</strong>
        </div>

        <div className="booking-info-box">
          <span>Total Price</span>
          <strong>₹{booking?.totalPrice || 0}</strong>
        </div>
      </div>

      <div className="booking-card-footer">
        <div className="booking-payment-info">
          Payment:{" "}
          <strong>{booking?.paymentStatus || "PENDING"}</strong>
        </div>

        {canCancel && (
          <button
            className="btn btn-outline"
            onClick={() => onCancel?.(booking.id)}
            disabled={cancelling}
          >
            {cancelling ? "Cancelling..." : "Cancel Booking"}
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingCard;