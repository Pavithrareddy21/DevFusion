import React from "react";
import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  return (
    <div className="hotel-card">
      <div className="hotel-card-image-wrapper">
        <img
          src={
            hotel?.imageUrl ||
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
          }
          alt={hotel?.name}
          className="hotel-card-image"
        />
      </div>

      <div className="hotel-card-body">
        <div className="hotel-card-top">
          <div>
            <h3 className="hotel-card-title">{hotel?.name}</h3>
            <p className="hotel-card-location">
              {hotel?.city}, {hotel?.address}
            </p>
          </div>

          <div className="hotel-card-rating">
            ⭐ {hotel?.rating || "4.5"}
          </div>
        </div>

        <p className="hotel-card-description">
          {hotel?.description?.length > 120
            ? `${hotel.description.slice(0, 120)}...`
            : hotel?.description}
        </p>

        <div className="hotel-card-footer">
          <div>
            <span className="hotel-card-price-label">Starting from</span>
            <h4 className="hotel-card-price">
              ₹{hotel?.startingPrice || hotel?.pricePerNight || 2999}
              <span>/night</span>
            </h4>
          </div>

          <Link to={`/hotels/${hotel?.id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;