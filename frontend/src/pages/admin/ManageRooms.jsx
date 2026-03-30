import React, { useEffect, useState } from "react";
import RoomForm from "../../components/admin/RoomForm";
import {
  createRoom,
  deleteRoom,
  getAdminHotels,
  getAdminRoomsByHotel,
  updateRoom,
} from "../../api/adminApi";

const emptyRoom = {
  hotelId: "",
  type: "",
  roomNumber: "",
  capacity: "",
  pricePerNight: "",
  imageUrl: "",
  description: "",
  amenities: "",
  available: true,
};

const ManageRooms = () => {
  const [hotels, setHotels] = useState([]);
  const [selectedHotelId, setSelectedHotelId] = useState("");
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(emptyRoom);
  const [editingId, setEditingId] = useState(null);
  const [loadingHotels, setLoadingHotels] = useState(true);
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoadingHotels(true);
        const response = await getAdminHotels();
        const hotelList = Array.isArray(response) ? response : [];
        setHotels(hotelList);

        if (hotelList.length) {
          setSelectedHotelId(String(hotelList[0].id));
        }
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load hotels.");
        setHotels([]);
      } finally {
        setLoadingHotels(false);
      }
    };

    fetchHotels();
  }, []);

  useEffect(() => {
    const fetchRooms = async () => {
      if (!selectedHotelId) {
        setRooms([]);
        return;
      }

      try {
        setLoadingRooms(true);
        setError("");
        const response = await getAdminRoomsByHotel(selectedHotelId);
        setRooms(Array.isArray(response) ? response : []);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load rooms.");
        setRooms([]);
      } finally {
        setLoadingRooms(false);
      }
    };

    fetchRooms();
  }, [selectedHotelId]);

  const handleSubmit = async (payload) => {
    try {
      setSubmitLoading(true);
      setError("");

      if (editingId) {
        const updated = await updateRoom(editingId, payload);
        setRooms((prev) =>
          prev.map((room) => (room.id === editingId ? updated : room))
        );
      } else {
        const created = await createRoom(payload);

        if (String(created.hotelId || created.hotel?.id) === String(selectedHotelId)) {
          setRooms((prev) => [created, ...prev]);
        }
      }

      setSelectedRoom({
        ...emptyRoom,
        hotelId: selectedHotelId,
      });
      setEditingId(null);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to save room.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (room) => {
    setSelectedRoom(room);
    setEditingId(room.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (roomId) => {
    try {
      setError("");
      await deleteRoom(roomId);
      setRooms((prev) => prev.filter((room) => room.id !== roomId));

      if (editingId === roomId) {
        setEditingId(null);
        setSelectedRoom({
          ...emptyRoom,
          hotelId: selectedHotelId,
        });
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete room.");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setSelectedRoom({
      ...emptyRoom,
      hotelId: selectedHotelId,
    });
  };

  return (
    <section>
      <div className="page-header">
        <h1>Manage Rooms</h1>
        <p>Create room inventory, update pricing, and manage availability.</p>
      </div>

      {error && <div className="auth-alert error">{error}</div>}

      <RoomForm
        hotels={hotels}
        initialValues={editingId ? selectedRoom : { ...selectedRoom, hotelId: selectedHotelId }}
        onSubmit={handleSubmit}
        loading={submitLoading}
        submitLabel={editingId ? "Update Room" : "Add Room"}
      />

      {editingId && (
        <div className="admin-inline-actions">
          <button className="btn btn-outline" onClick={handleCancelEdit}>
            Cancel Edit
          </button>
        </div>
      )}

      <div className="admin-list-section">
        <div className="admin-filter-row">
          <div className="form-group admin-filter-select">
            <label>Select Hotel to View Rooms</label>
            <select
              value={selectedHotelId}
              onChange={(e) => setSelectedHotelId(e.target.value)}
              disabled={loadingHotels}
            >
              {hotels.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loadingRooms ? (
          <div className="section-message">Loading rooms...</div>
        ) : !rooms.length ? (
          <div className="empty-state">
            <h3>No rooms found</h3>
            <p>No room records exist for the selected hotel yet.</p>
          </div>
        ) : (
          <div className="admin-entity-list">
            {rooms.map((room) => (
              <div key={room.id} className="admin-entity-card">
                <div className="admin-entity-top">
                  <div>
                    <h3>{room.type || room.name}</h3>
                    <p>
                      Room No: {room.roomNumber} • Capacity: {room.capacity}
                    </p>
                  </div>
                  <span
                    className={`admin-entity-badge ${
                      room.available ? "badge-success" : "badge-warning"
                    }`}
                  >
                    {room.available ? "Available" : "Unavailable"}
                  </span>
                </div>

                <p className="admin-entity-description">
                  {room.description || "No description available."}
                </p>

                <div className="admin-entity-footer">
                  <strong>₹{room.pricePerNight || 0} / night</strong>

                  <div className="admin-entity-actions">
                    <button
                      className="btn btn-outline"
                      onClick={() => handleEdit(room)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleDelete(room.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ManageRooms;