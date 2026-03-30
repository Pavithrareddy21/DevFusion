import React, { useEffect, useState } from "react";

const HotelSearchForm = ({ onSearch, initialValues = {} }) => {
  const [formData, setFormData] = useState({
    city: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  useEffect(() => {
    setFormData({
      city: initialValues.city || "",
      checkIn: initialValues.checkIn || "",
      checkOut: initialValues.checkOut || "",
      guests: Number(initialValues.guests) || 1,
    });
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(formData);
  };

  return (
    <form className="hotel-search-form" onSubmit={handleSubmit}>
      <div className="hotel-search-grid">
        <div className="form-group">
          <label>Destination</label>
          <input
            type="text"
            name="city"
            placeholder="City or location"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Check-in</label>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Check-out</label>
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Guests</label>
          <select name="guests" value={formData.guests} onChange={handleChange}>
            <option value={1}>1 Guest</option>
            <option value={2}>2 Guests</option>
            <option value={3}>3 Guests</option>
            <option value={4}>4 Guests</option>
            <option value={5}>5+ Guests</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary hotel-search-btn">
          Search Stays
        </button>
      </div>
    </form>
  );
};

export default HotelSearchForm;
