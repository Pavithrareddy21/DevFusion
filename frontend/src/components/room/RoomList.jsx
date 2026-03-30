import React from "react";
import RoomCard from "./RoomCard";

const RoomList = ({
  rooms = [],
  loading = false,
  hotelId,
  checkIn,
  checkOut,
  guests,
  emptyMessage,
}) => {
  if (loading) {
    return <div className="section-message">Loading available rooms...</div>;
  }

  if (!rooms.length) {
    return (
      <div className="empty-state">
        <h3>No rooms available</h3>
        <p>
          {emptyMessage ||
            "No matching rooms were found for the selected dates or filters."}
        </p>
      </div>
    );
  }

  return (
    <div className="room-list">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          hotelId={hotelId}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
        />
      ))}
    </div>
  );
};

export default RoomList;