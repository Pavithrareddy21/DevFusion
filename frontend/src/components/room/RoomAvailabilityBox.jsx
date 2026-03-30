import React, { useState } from "react";

const RoomAvailabilityBox = ({
  onCheckAvailability,
  initialValues = {},
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    checkIn: initialValues.checkIn || "",
    checkOut: initialValues.checkOut || "",
    guests: initialValues.guests || 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCheckAvailability(formData);
  };

  return (
    <div className="availability-box">
      <div className="availability-box-header">
        <div>
          <h3>Check Room Availability</h3>
          <p>Select your stay dates and guests to view available rooms.</p>
        </div>
      </div>

      <form className="availability-form" onSubmit={handleSubmit}>
        <div className="availability-grid">
          <div className="form-group">
            <label>Check-in</label>
            <input
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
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
              required
            />
          </div>

          <div className="form-group">
            <label>Guests</label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
              <option value={5}>5+ Guests</option>
            </select>
          </div>

          <div className="availability-action">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Checking..." : "Check Availability"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default RoomAvailabilityBox;