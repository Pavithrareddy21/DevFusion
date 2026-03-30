import React from "react";
import { Link } from "react-router-dom";

const RoomCard = ({ room, hotelId, checkIn, checkOut, guests }) => {
  const amenities = room?.amenities || [];

  const bookingUrl = `/booking/${room?.id}?hotelId=${hotelId || ""}&checkIn=${
    checkIn || ""
  }&checkOut=${checkOut || ""}&guests=${guests || ""}`;

  return (
    <div className="room-card">
      <div className="room-card-image-wrap">
        <img
          src={
            room?.imageUrl ||
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
          }
          alt={room?.type || room?.name || "Room"}
          className="room-card-image"
        />
      </div>

      <div className="room-card-content">
        <div className="room-card-header">
          <div>
            <h3 className="room-card-title">
              {room?.type || room?.name || "Deluxe Room"}
            </h3>
            <p className="room-card-subtitle">
              Room No: {room?.roomNumber || "N/A"} • Capacity:{" "}
              {room?.capacity || 2} Guests
            </p>
          </div>

          <div className={`room-status ${room?.available ? "available" : "limited"}`}>
            {room?.available ? "Available" : "Check Dates"}
          </div>
        </div>

        <p className="room-card-description">
          {room?.description?.length > 140
            ? `${room.description.slice(0, 140)}...`
            : room?.description ||
              "A comfortable room designed for a pleasant and relaxing stay."}
        </p>

        {!!amenities.length && (
          <div className="room-amenities">
            {amenities.slice(0, 5).map((amenity, index) => (
              <span key={index} className="room-amenity-badge">
                {typeof amenity === "string" ? amenity : amenity?.name}
              </span>
            ))}
          </div>
        )}

        <div className="room-card-footer">
          <div>
            <span className="room-price-label">Per night</span>
            <h4 className="room-price">
              ₹{room?.pricePerNight || room?.price || 2999}
            </h4>
          </div>

          <div className="room-card-actions">
            <Link to={bookingUrl} className="btn btn-primary">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;