import React from "react";

const HotelDetailsCard = ({ hotel }) => {
  return (
    <section className="hotel-details-card">
      <div className="hotel-details-image-wrap">
        <img
          src={
            hotel?.imageUrl ||
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80"
          }
          alt={hotel?.name}
          className="hotel-details-image"
        />
      </div>

      <div className="hotel-details-content">
        <div className="hotel-details-header">
          <div>
            <h1>{hotel?.name}</h1>
            <p>
              {hotel?.address}, {hotel?.city}
            </p>
          </div>
          <div className="hotel-card-rating">⭐ {hotel?.rating || "4.5"}</div>
        </div>

        <p className="hotel-details-description">{hotel?.description}</p>

        <div className="hotel-details-meta">
          <div className="hotel-meta-box">
            <span>Check-in</span>
            <strong>12:00 PM</strong>
          </div>
          <div className="hotel-meta-box">
            <span>Check-out</span>
            <strong>11:00 AM</strong>
          </div>
          <div className="hotel-meta-box">
            <span>Starting Price</span>
            <strong>₹{hotel?.startingPrice || hotel?.pricePerNight || 2999}</strong>
          </div>
        </div>

        {!!hotel?.amenities?.length && (
          <div className="hotel-amenities">
            <h3>Amenities</h3>
            <div className="amenities-list">
              {hotel.amenities.map((amenity, index) => (
                <span key={index} className="amenity-badge">
                  {typeof amenity === "string" ? amenity : amenity.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HotelDetailsCard;