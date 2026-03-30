import React from "react";
import { useNavigate } from "react-router-dom";
import HotelSearchForm from "../components/hotel/HotelSearchForm";

const Home = () => {
  const navigate = useNavigate();

  const handleSearch = (searchData) => {
    const queryParams = new URLSearchParams();

    if (searchData.city) queryParams.set("city", searchData.city);
    if (searchData.checkIn) queryParams.set("checkIn", searchData.checkIn);
    if (searchData.checkOut) queryParams.set("checkOut", searchData.checkOut);
    if (searchData.guests) queryParams.set("guests", searchData.guests);

    navigate(`/hotels?${queryParams.toString()}`);
  };

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-content">
          <div className="home-hero-text">
            <span className="hero-badge">Premium Hotel Booking Experience</span>
            <h1>Book comfortable stays for your next journey</h1>
            <p>
              Discover hotels, compare rooms, check availability, and reserve
              your perfect stay with a smooth and modern booking experience.
            </p>
          </div>

          <div className="home-search-card">
            <HotelSearchForm onSearch={handleSearch} />
          </div>
        </div>
      </section>

      <section className="page-wrapper">
        <div className="container">
          <div className="section-heading">
            <h2>Why choose StayEase?</h2>
            <p>
              Designed for simple searching, transparent pricing, and smooth
              booking.
            </p>
          </div>

          <div className="home-feature-grid">
            <div className="home-feature-card">
              <h3>Smart Search</h3>
              <p>
                Search hotels by city, stay dates, guest count, and pricing
                filters in a simple flow.
              </p>
            </div>

            <div className="home-feature-card">
              <h3>Real-Time Availability</h3>
              <p>
                View available rooms based on your selected dates for a more
                realistic booking experience.
              </p>
            </div>

            <div className="home-feature-card">
              <h3>Simple Booking Flow</h3>
              <p>
                Clear room details, stay summary, and booking confirmation make
                the process easy to trust.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;