import React, { useEffect, useState } from "react";
import HotelForm from "../../components/admin/HotelForm";
import {
  createHotel,
  deleteHotel,
  getAdminHotels,
  updateHotel,
} from "../../api/adminApi";

const emptyHotel = {
  name: "",
  city: "",
  address: "",
  description: "",
  rating: "",
  imageUrl: "",
  startingPrice: "",
  amenities: "",
};

const ManageHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(emptyHotel);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHotels = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getAdminHotels();
      setHotels(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load hotels.");
      setHotels([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleSubmit = async (payload) => {
    try {
      setSubmitLoading(true);
      setError("");

      if (editingId) {
        const updated = await updateHotel(editingId, payload);
        setHotels((prev) =>
          prev.map((hotel) => (hotel.id === editingId ? updated : hotel))
        );
      } else {
        const created = await createHotel(payload);
        setHotels((prev) => [created, ...prev]);
      }

      setSelectedHotel(emptyHotel);
      setEditingId(null);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to save hotel.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (hotel) => {
    setSelectedHotel(hotel);
    setEditingId(hotel.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (hotelId) => {
    try {
      setError("");
      await deleteHotel(hotelId);
      setHotels((prev) => prev.filter((hotel) => hotel.id !== hotelId));

      if (editingId === hotelId) {
        setEditingId(null);
        setSelectedHotel(emptyHotel);
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete hotel.");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setSelectedHotel(emptyHotel);
  };

  return (
    <section>
      <div className="page-header">
        <h1>Manage Hotels</h1>
        <p>Add premium listings, maintain descriptions, and keep every property presentation-ready.</p>
      </div>

      {error && <div className="auth-alert error">{error}</div>}

      <HotelForm
        initialValues={selectedHotel}
        onSubmit={handleSubmit}
        loading={submitLoading}
        submitLabel={editingId ? "Update Hotel" : "Add Hotel"}
      />

      {editingId && (
        <div className="admin-inline-actions">
          <button className="btn btn-outline" onClick={handleCancelEdit}>
            Cancel Edit
          </button>
        </div>
      )}

      <div className="admin-list-section">
        <div className="section-heading">
          <h2>Hotel Listings</h2>
          <p>All hotel records are shown here for quick management.</p>
        </div>

        {loading ? (
          <div className="section-message">Loading hotels...</div>
        ) : !hotels.length ? (
          <div className="empty-state">
            <h3>No hotels added yet</h3>
            <p>Start by adding your first hotel to the platform.</p>
          </div>
        ) : (
          <div className="admin-entity-list">
            {hotels.map((hotel) => (
              <div key={hotel.id} className="admin-entity-card">
                <div className="admin-entity-top">
                  <div>
                    <h3>{hotel.name}</h3>
                    <p>
                      {hotel.city}, {hotel.address}
                    </p>
                  </div>
                  <span className="admin-entity-badge">
                    ⭐ {hotel.rating || "4.5"}
                  </span>
                </div>

                <p className="admin-entity-description">
                  {hotel.description || "Description is required for every listing."}
                </p>

                <div className="admin-entity-footer">
                  <strong>Starting from ₹{hotel.startingPrice || 0}</strong>

                  <div className="admin-entity-actions">
                    <button
                      className="btn btn-outline"
                      onClick={() => handleEdit(hotel)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleDelete(hotel.id)}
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

export default ManageHotels;