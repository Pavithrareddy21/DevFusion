import React from "react";

const HotelFilter = ({ filters, onChange, onReset }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({
      ...filters,
      [name]: value,
    });
  };

  return (
    <div className="hotel-filter">
      <div className="hotel-filter-header">
        <h3>Filters</h3>
        <button type="button" className="btn btn-outline" onClick={onReset}>
          Reset
        </button>
      </div>

      <div className="hotel-filter-group">
        <label>Min Price</label>
        <input
          type="number"
          name="minPrice"
          placeholder="e.g. 2000"
          value={filters.minPrice || ""}
          onChange={handleChange}
        />
      </div>

      <div className="hotel-filter-group">
        <label>Max Price</label>
        <input
          type="number"
          name="maxPrice"
          placeholder="e.g. 8000"
          value={filters.maxPrice || ""}
          onChange={handleChange}
        />
      </div>

      <div className="hotel-filter-group">
        <label>Amenities</label>
        <select
          name="amenities"
          value={filters.amenities || ""}
          onChange={handleChange}
        >
          <option value="">All Amenities</option>
          <option value="wifi">WiFi</option>
          <option value="pool">Pool</option>
          <option value="parking">Parking</option>
          <option value="breakfast">Breakfast</option>
          <option value="ac">AC</option>
        </select>
      </div>

      <div className="hotel-filter-group">
        <label>Rating</label>
        <select
          name="rating"
          value={filters.rating || ""}
          onChange={handleChange}
        >
          <option value="">All Ratings</option>
          <option value="5">5 Star</option>
          <option value="4">4+ Star</option>
          <option value="3">3+ Star</option>
        </select>
      </div>
    </div>
  );
};

export default HotelFilter;