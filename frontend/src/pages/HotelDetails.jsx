import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import HotelDetailsCard from "../components/hotel/HotelDetailsCard";
import RoomAvailabilityBox from "../components/room/RoomAvailabilityBox";
import RoomList from "../components/room/RoomList";
import Loader from "../components/common/Loader";
import { getHotelDetailsService } from "../services/hotelService";
import {
  checkRoomAvailabilityService,
  getRoomsByHotelService,
} from "../services/roomService";

const HotelDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loadingHotel, setLoadingHotel] = useState(true);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [error, setError] = useState("");

  const [availabilityData, setAvailabilityData] = useState({
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    guests: searchParams.get("guests") || 1,
  });

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoadingHotel(true);
        const response = await getHotelDetailsService(id);
        setHotel(response);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load hotel details.");
      } finally {
        setLoadingHotel(false);
      }
    };

    const fetchRooms = async () => {
      try {
        setLoadingRooms(true);
        const response = await getRoomsByHotelService(id);
        setRooms(Array.isArray(response) ? response : []);
      } catch (err) {
        setRooms([]);
      } finally {
        setLoadingRooms(false);
      }
    };

    fetchHotel();
    fetchRooms();
  }, [id]);

  const handleCheckAvailability = async (formData) => {
    try {
      setAvailabilityLoading(true);
      setError("");
      setAvailabilityData(formData);

      const response = await checkRoomAvailabilityService({
        hotelId: id,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: formData.guests,
      });

      setRooms(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to check room availability.");
      setRooms([]);
    } finally {
      setAvailabilityLoading(false);
    }
  };

  if (loadingHotel) {
    return <Loader text="Loading hotel details..." />;
  }

  if (!hotel) {
    return (
      <section className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <h3>Hotel not found</h3>
            <p>The requested hotel could not be loaded.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-wrapper">
      <div className="container">
        {error && <div className="auth-alert error">{error}</div>}

        <HotelDetailsCard hotel={hotel} />

        <RoomAvailabilityBox
          onCheckAvailability={handleCheckAvailability}
          initialValues={availabilityData}
          loading={availabilityLoading}
        />

        <div className="section-heading room-section-heading">
          <h2>Available rooms</h2>
          <p>Choose a room that matches your comfort, guests, and budget.</p>
        </div>

        <RoomList
          rooms={rooms}
          loading={loadingRooms || availabilityLoading}
          hotelId={id}
          checkIn={availabilityData.checkIn}
          checkOut={availabilityData.checkOut}
          guests={availabilityData.guests}
          emptyMessage="No rooms are currently available for the selected dates."
        />
      </div>
    </section>
  );
};

export default HotelDetails;