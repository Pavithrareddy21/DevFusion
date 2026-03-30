import React, { useEffect, useState } from "react";

const BookingForm = ({
  initialValues = {},
  onSubmit,
  loading = false,
  room,
  hotel,
}) => {
  const [formData, setFormData] = useState({
    checkIn: initialValues.checkIn || "",
    checkOut: initialValues.checkOut || "",
    guests: initialValues.guests || 1,
    specialRequests: initialValues.specialRequests || "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      checkIn: initialValues.checkIn || prev.checkIn,
      checkOut: initialValues.checkOut || prev.checkOut,
      guests: initialValues.guests || prev.guests,
    }));
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      roomId: room?.id,
      hotelId: hotel?.id,
    });
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="booking-form-card">
      <div className="booking-form-header">
        <h2>Complete Your Booking</h2>
        <p>Review your stay details and confirm your reservation.</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="booking-form-grid">
          <div className="form-group">
            <label>Check-in</label>
            <input
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              min={today}
              required
            />
          </div>

          <div className="form-group">
            <label>Check-out</label>
            <input
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              min={formData.checkIn || today}
              required
            />
          </div>

          <div className="form-group">
            <label>Guests</label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              required
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
              <option value={5}>5 Guests</option>
            </select>
          </div>

          <div className="form-group booking-form-room-info">
            <label>Selected Room</label>
            <div className="readonly-box">
              {room?.type || room?.name || "Selected Room"}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>Special Requests</label>
          <textarea
            name="specialRequests"
            rows="4"
            placeholder="Any special requests for your stay?"
            value={formData.specialRequests}
            onChange={handleChange}
          />
        </div>

        <div className="booking-form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Confirming..." : "Confirm Booking"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;