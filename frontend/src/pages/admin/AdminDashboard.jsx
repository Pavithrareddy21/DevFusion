import React, { useEffect, useState } from "react";
import { getAdminHotels, getAdminRoomsByHotel, getAllBookingsForAdmin } from "../../api/adminApi";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalHotels: 0,
    totalRooms: 0,
    totalBookings: 0,
    confirmedBookings: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const hotels = await getAdminHotels();
        const hotelList = Array.isArray(hotels) ? hotels : [];

        let roomCount = 0;
        for (const hotel of hotelList) {
          try {
            const rooms = await getAdminRoomsByHotel(hotel.id);
            roomCount += Array.isArray(rooms) ? rooms.length : 0;
          } catch {
            roomCount += 0;
          }
        }

        const bookings = await getAllBookingsForAdmin();
        const bookingList = Array.isArray(bookings) ? bookings : [];
        const confirmedBookings = bookingList.filter((booking) => {
          const status = booking?.bookingStatus || booking?.status;
          return status === "CONFIRMED";
        }).length;

        setStats({
          totalHotels: hotelList.length,
          totalRooms: roomCount,
          totalBookings: bookingList.length,
          confirmedBookings,
        });
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const cards = [
    { label: "Hotels Live", value: stats.totalHotels, meta: "Properties listed across the platform" },
    { label: "Rooms Managed", value: stats.totalRooms, meta: "Inventory currently available to manage" },
    { label: "Bookings Received", value: stats.totalBookings, meta: "Reservations captured in the system" },
    { label: "Confirmed Stays", value: stats.confirmedBookings, meta: "Bookings already locked and approved" },
  ];

  return (
    <section className="admin-page-stack">
      <div className="admin-hero-card">
        <div>
          <span className="admin-hero-kicker">StayEase Admin</span>
          <h1>Modern operations dashboard</h1>
          <p>
            Manage hotels, rooms, and bookings from one polished control center built for faster decisions.
          </p>
        </div>
        <div className="admin-hero-badge">Live overview</div>
      </div>

      {error && <div className="auth-alert error">{error}</div>}

      <div className="admin-stats-grid admin-stats-grid-premium">
        {cards.map((card) => (
          <div key={card.label} className="admin-stat-card premium-stat-card">
            <span>{card.label}</span>
            <h2>{loading ? "..." : card.value}</h2>
            <p>{card.meta}</p>
          </div>
        ))}
      </div>

      <div className="admin-dashboard-panels">
        <div className="admin-dashboard-note premium-panel">
          <h3>What admins can do</h3>
          <p>
            Add hotel listings, maintain room inventory, review bookings, and keep the booking experience controlled from one place.
          </p>
        </div>
        <div className="admin-dashboard-note premium-panel">
          <h3>Access policy</h3>
          <p>
            Hotel and room management are restricted to admins. Regular users can browse, login, and create bookings only.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
