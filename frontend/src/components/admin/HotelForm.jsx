import React, { useEffect, useState } from "react";

const HotelForm = ({
  initialValues = {},
  onSubmit,
  loading = false,
  submitLabel = "Save Hotel",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    address: "",
    description: "",
    rating: "",
    imageUrl: "",
    startingPrice: "",
    amenities: "",
  });

  useEffect(() => {
    setFormData({
      name: initialValues.name || "",
      city: initialValues.city || "",
      address: initialValues.address || "",
      description: initialValues.description || "",
      rating: initialValues.rating || "",
      imageUrl: initialValues.imageUrl || "",
      startingPrice: initialValues.startingPrice || "",
      amenities: Array.isArray(initialValues.amenities)
        ? initialValues.amenities
            .map((item) => (typeof item === "string" ? item : item.name))
            .join(", ")
        : initialValues.amenities || "",
    });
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

    if (!formData.description.trim()) {
      return;
    }

    const payload = {
      ...formData,
      rating: formData.rating ? Number(formData.rating) : null,
      startingPrice: formData.startingPrice
        ? Number(formData.startingPrice)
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
        <h2>Hotel Details</h2>
        <p>Add or update hotel information with a clean structure.</p>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <div className="form-group">
            <label>Hotel Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter hotel name"
              required
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
              required
            />
          </div>

          <div className="form-group admin-form-full">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter hotel address"
              required
            />
          </div>

          <div className="form-group">
            <label>Rating</label>
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              placeholder="e.g. 4.5"
              min="1"
              max="5"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label>Starting Price</label>
            <input
              type="number"
              name="startingPrice"
              value={formData.startingPrice}
              onChange={handleChange}
              placeholder="e.g. 3500"
              min="0"
            />
          </div>

          <div className="form-group admin-form-full">
            <label>Image URL</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Paste hotel image URL"
            />
          </div>

          <div className="form-group admin-form-full">
            <label>Description</label>
            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a short hotel description"
              minLength={10}
              required
            />
            <small className="field-help">A short description is required for every hotel listing.</small>
          </div>

          <div className="form-group admin-form-full">
            <label>Amenities</label>
            <input
              type="text"
              name="amenities"
              value={formData.amenities}
              onChange={handleChange}
              placeholder="WiFi, Pool, Parking, Breakfast"
            />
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

export default HotelForm;