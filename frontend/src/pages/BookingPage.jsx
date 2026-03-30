import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import BookingForm from "../components/booking/BookingForm";
import BookingSummary from "../components/booking/BookingSummary";
import Loader from "../components/common/Loader";
import { createBookingService } from "../services/bookingService";
import { getHotelDetailsService } from "../services/hotelService";
import { getRoomDetailsService } from "../services/roomService";

const BookingPage = () => {
  const { roomId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const hotelId = searchParams.get("hotelId");
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = Number(searchParams.get("guests")) || 1;

  const [hotel, setHotel] = useState(null);
  const [room, setRoom] = useState(null);
  const [bookingData, setBookingData] = useState({ checkIn, checkOut, guests });
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        setLoading(true);
        setError("");
        const roomResponse = await getRoomDetailsService(roomId);
        setRoom(roomResponse);
        const resolvedHotelId = hotelId || roomResponse?.hotel?.id;
        if (resolvedHotelId) {
          const hotelResponse = await getHotelDetailsService(resolvedHotelId);
          setHotel(hotelResponse);
        }
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load booking details. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookingDetails();
  }, [roomId, hotelId]);

  const handleBookingSubmit = async (formData) => {
    try {
      setSubmitLoading(true);
      setError("");
      setBookingData(formData);
      const payload = {
        roomId: Number(roomId),
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: Number(formData.guests),
        specialRequests: formData.specialRequests || "",
      };
      await createBookingService(payload);
      navigate("/my-bookings");
    } catch (err) {
      setError(err?.response?.data?.message || "Booking could not be completed. Please try again.");
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) return <Loader text="Preparing your booking..." />;
  if (!room) return <section className="page-wrapper"><div className="container"><div className="empty-state"><h3>Room not found</h3><p>The selected room could not be loaded.</p></div></div></section>;

  return (
    <section className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1>Confirm your stay</h1>
          <p>Review your booking details carefully before final confirmation.</p>
        </div>
        {error && <div className="auth-alert error">{error}</div>}
        <div className="booking-layout">
          <BookingForm initialValues={bookingData} onSubmit={handleBookingSubmit} loading={submitLoading} room={room} hotel={hotel} />
          <BookingSummary hotel={hotel} room={room} bookingData={bookingData} />
        </div>
      </div>
    </section>
  );
};

export default BookingPage;
