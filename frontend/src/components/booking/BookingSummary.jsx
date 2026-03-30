import React from "react";
import calculateNights from "../../utils/calculateNights";

const BookingSummary = ({ hotel, room, bookingData = {} }) => {
  const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);
  const pricePerNight = Number(room?.pricePerNight || room?.price || 0);
  const subtotal = nights > 0 ? nights * pricePerNight : 0;
  const taxes = subtotal * 0.12;
  const total = subtotal + taxes;

  return (
    <aside className="booking-summary-card">
      <h3>Booking Summary</h3>

      <div className="booking-summary-hotel">
        <img
          src={
            hotel?.imageUrl ||
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
          }
          alt={hotel?.name}
          className="booking-summary-image"
        />
        <div>
          <h4>{hotel?.name || "Hotel Name"}</h4>
          <p>{hotel?.city || "City"}</p>
          <span>{room?.type || room?.name || "Room"}</span>
        </div>
      </div>

      <div className="booking-summary-details">
        <div className="summary-row">
          <span>Check-in</span>
          <strong>{bookingData.checkIn || "-"}</strong>
        </div>
        <div className="summary-row">
          <span>Check-out</span>
          <strong>{bookingData.checkOut || "-"}</strong>
        </div>
        <div className="summary-row">
          <span>Guests</span>
          <strong>{bookingData.guests || 1}</strong>
        </div>
        <div className="summary-row">
          <span>Nights</span>
          <strong>{nights > 0 ? nights : 0}</strong>
        </div>
      </div>

      <div className="booking-summary-pricing">
        <div className="summary-row">
          <span>Price per night</span>
          <strong>₹{pricePerNight}</strong>
        </div>
        <div className="summary-row">
          <span>Subtotal</span>
          <strong>₹{subtotal.toFixed(2)}</strong>
        </div>
        <div className="summary-row">
          <span>Taxes & Fees</span>
          <strong>₹{taxes.toFixed(2)}</strong>
        </div>
        <div className="summary-row total-row">
          <span>Total</span>
          <strong>₹{total.toFixed(2)}</strong>
        </div>
      </div>
    </aside>
  );
};

export default BookingSummary;