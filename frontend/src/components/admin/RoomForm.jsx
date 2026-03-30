import React, { useEffect, useState } from "react";

const RoomForm = ({
  hotels = [],
  initialValues = {},
  onSubmit,
  loading = false,
  submitLabel = "Save Room",
}) => {
  const [formData, setFormData] = useState({
    hotelId: "",
    type: "",
    roomNumber: "",
    capacity: "",
    pricePerNight: "",
    imageUrl: "",
    description: "",
    amenities: "",
    available: true,
  });

  useEffect(() => {
    setFormData({
      hotelId: initialValues.hotelId || initialValues.hotel?.id || "",
      type: initialValues.type || "",
      roomNumber: initialValues.roomNumber || "",
      capacity: initialValues.capacity || "",
      pricePerNight: initialValues.pricePerNight || "",
      imageUrl: initialValues.imageUrl || "",
      description: initialValues.description || "",
      amenities: Array.isArray(initialValues.amenities)
        ? initialValues.amenities
            .map((item) => (typeof item === "string" ? item : item.name))
            .join(", ")
        : initialValues.amenities || "",
      available:
        typeof initialValues.available === "boolean"
          ? initialValues.available
          : true,
    });
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      hotelId: Number(formData.hotelId),
      capacity: formData.capacity ? Number(formData.capacity) : null,
      pricePerNight: formData.pricePerNight
        ? Number(formData.pricePerNight)
        : null,
      amenities: formData.amenities
        ? formData.amenities.split(",").map((item) => item.trim()).filter(Boolean)
        : [],
    };

    onSubmit(payload);
  };

  return (
    <div className="admin-form-card">
      <div className="admin-form-header">
        <h2>Room Details</h2>
        <p>Create or update room information for hotel inventory management.</p>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <div className="form-group">
            <label>Select Hotel</label>
            <select
              name="hotelId"
              value={formData.hotelId}
              onChange={handleChange}
              required
            >
              <option value="">Choose hotel</option>
              {hotels.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Room Type</label>
            <input
              type="text"
              name="type"
              value={formData.type}
              onChange={handleChange}
              placeholder="e.g. Deluxe, Suite"
              required
            />
          </div>

          <div className="form-group">
            <label>Room Number</label>
            <input
              type="text"
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              placeholder="e.g. 204"
              required
            />
          </div>

          <div className="form-group">
            <label>Capacity</label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              placeholder="e.g. 2"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Price per Night</label>
            <input
              type="number"
              name="pricePerNight"
              value={formData.pricePerNight}
              onChange={handleChange}
              placeholder="e.g. 4500"
              min="0"
              required
            />
          </div>

          <div className="form-group admin-form-full">
            <label>Image URL</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Paste room image URL"
            />
          </div>

          <div className="form-group admin-form-full">
            <label>Description</label>
            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a short room description"
            />
          </div>

          <div className="form-group admin-form-full">
            <label>Amenities</label>
            <input
              type="text"
              name="amenities"
              value={formData.amenities}
              onChange={handleChange}
              placeholder="WiFi, AC, Breakfast, Balcony"
            />
          </div>

          <div className="form-checkbox-group admin-form-full">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleChange}
              />
              <span>Available for booking</span>
            </label>
          </div>
        </div>

        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RoomForm;