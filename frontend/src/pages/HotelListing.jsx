import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import HotelFilter from "../components/hotel/HotelFilter";
import HotelList from "../components/hotel/HotelList";
import HotelSearchForm from "../components/hotel/HotelSearchForm";
import {
  getHotelsService,
  searchHotelsService,
} from "../services/hotelService";

const HotelListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const initialSearch = useMemo(
    () => ({
      city: searchParams.get("city") || "",
      checkIn: searchParams.get("checkIn") || "",
      checkOut: searchParams.get("checkOut") || "",
      guests: searchParams.get("guests") || 1,
    }),
    [searchParams]
  );

  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    amenities: "",
    rating: "",
  });

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      setError("");

      try {
        const hasSearchData =
          initialSearch.city ||
          initialSearch.checkIn ||
          initialSearch.checkOut ||
          initialSearch.guests;

        let response = [];

        if (hasSearchData) {
          response = await searchHotelsService({
            ...initialSearch,
            ...filters,
          });
        } else {
          response = await getHotelsService(filters);
        }

        let filteredHotels = Array.isArray(response) ? response : [];

        if (filters.rating) {
          filteredHotels = filteredHotels.filter(
            (hotel) => Number(hotel.rating) >= Number(filters.rating)
          );
        }

        setHotels(filteredHotels);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load hotels.");
        setHotels([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [initialSearch, filters]);

  const handleSearch = (searchData) => {
    const params = new URLSearchParams();

    if (searchData.city) params.set("city", searchData.city);
    if (searchData.checkIn) params.set("checkIn", searchData.checkIn);
    if (searchData.checkOut) params.set("checkOut", searchData.checkOut);
    if (searchData.guests) params.set("guests", searchData.guests);

    setSearchParams(params);
  };

  const handleFilterChange = (updatedFilters) => {
    setFilters(updatedFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      amenities: "",
      rating: "",
    });
  };

  return (
    <section className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1>Find your perfect stay</h1>
          <p>
            Search by destination, compare hotel options, and choose the best
            room for your trip.
          </p>
        </div>

        <HotelSearchForm onSearch={handleSearch} initialValues={initialSearch} />

        <div className="listing-layout">
          <aside className="listing-sidebar">
            <HotelFilter
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
            />
          </aside>

          <div className="listing-results">
            {error && <div className="auth-alert error">{error}</div>}

            <HotelList
              hotels={hotels}
              loading={loading}
              emptyMessage="No hotels matched your search and filter criteria."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotelListing;