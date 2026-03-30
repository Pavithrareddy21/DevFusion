import React from "react";
import HotelCard from "./HotelCard";

const HotelList = ({ hotels = [], loading = false, emptyMessage }) => {
  if (loading) {
    return <div className="section-message">Loading hotels...</div>;
  }

  if (!hotels.length) {
    return (
      <div className="empty-state">
        <h3>No hotels found</h3>
        <p>{emptyMessage || "Try changing your filters or search details."}</p>
      </div>
    );
  }

  return (
    <div className="hotel-list">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
};

export default HotelList;