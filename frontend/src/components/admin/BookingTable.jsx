import React from "react";

const BookingTable = ({
  bookings = [],
  onStatusChange,
  loading = false,
  updatingId = null,
}) => {
  if (loading) {
    return <div className="section-message">Loading bookings...</div>;
  }

  if (!bookings.length) {
    return (
      <div className="empty-state">
        <h3>No bookings found</h3>
        <p>Booking records will appear here once customers make reservations.</p>
      </div>
    );
  }

  return (
    <div className="admin-table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer</th>
            <th>Hotel</th>
            <th>Room</th>
            <th>Dates</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => {
            const bookingStatus = booking?.bookingStatus || booking?.status || "PENDING";

            return (
              <tr key={booking.id}>
                <td>#{booking.id}</td>
                <td>{booking?.userName || booking?.user?.name || "Guest"}</td>
                <td>{booking?.hotelName || booking?.hotel?.name || "-"}</td>
                <td>{booking?.roomType || booking?.room?.type || "-"}</td>
                <td>
                  <div className="table-date-block">
                    <span>{booking?.checkInDate || booking?.checkIn || "-"}</span>
                    <span>to</span>
                    <span>{booking?.checkOutDate || booking?.checkOut || "-"}</span>
                  </div>
                </td>
                <td>₹{booking?.totalPrice || 0}</td>
                <td>{booking?.paymentStatus || "PENDING"}</td>
                <td>
                  <span
                    className={`booking-status status-${bookingStatus.toLowerCase()}`}
                  >
                    {bookingStatus}
                  </span>
                </td>
                <td>
                  <select
                    className="admin-status-select"
                    value={bookingStatus}
                    onChange={(e) => onStatusChange?.(booking.id, e.target.value)}
                    disabled={updatingId === booking.id}
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default BookingTable;