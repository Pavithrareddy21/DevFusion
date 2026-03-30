package com.hotelbooking.web.service;

import com.hotelbooking.web.dto.request.HotelRequest;
import com.hotelbooking.web.entity.Hotel;
import com.hotelbooking.web.exception.ResourceNotFoundException;
import com.hotelbooking.web.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;

    public Hotel createHotel(HotelRequest request) {
        Hotel hotel = new Hotel();
        applyRequest(hotel, request);
        return hotelRepository.save(hotel);
    }

    public Hotel updateHotel(Long id, HotelRequest request) {
        Hotel hotel = getHotelById(id);
        applyRequest(hotel, request);
        return hotelRepository.save(hotel);
    }

    public void deleteHotel(Long id) {
        hotelRepository.deleteById(id);
    }

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public Hotel getHotelById(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found"));
    }

    public List<Hotel> searchHotels(String city, Double minPrice, Double maxPrice, String amenities) {
        List<Hotel> hotels;
        if (city != null && !city.isBlank()) {
            hotels = hotelRepository.findByCityContainingIgnoreCaseOrLocationContainingIgnoreCase(city, city);
        } else {
            hotels = hotelRepository.findAll();
        }

        return hotels.stream()
                .filter(h -> minPrice == null || (h.getStartingPrice() != null && h.getStartingPrice() >= minPrice))
                .filter(h -> maxPrice == null || (h.getStartingPrice() != null && h.getStartingPrice() <= maxPrice))
                .filter(h -> amenities == null || amenities.isBlank() || containsAmenity(h, amenities))
                .sorted(Comparator.comparing(Hotel::getRating, Comparator.nullsLast(Comparator.reverseOrder())))
                .collect(Collectors.toList());
    }

    private boolean containsAmenity(Hotel hotel, String amenity) {
        return hotel.getAmenities() != null && hotel.getAmenities().stream()
                .filter(item -> item != null)
                .map(item -> item.toLowerCase(Locale.ROOT))
                .anyMatch(item -> item.contains(amenity.toLowerCase(Locale.ROOT)));
    }

    private void applyRequest(Hotel hotel, HotelRequest request) {
        hotel.setName(request.getName());
        hotel.setLocation(request.getLocation() != null && !request.getLocation().isBlank() ? request.getLocation() : request.getCity());
        hotel.setCity(request.getCity());
        hotel.setAddress(request.getAddress());
        hotel.setDescription(request.getDescription());
        hotel.setImageUrl(request.getImageUrl());
        hotel.setRating(request.getRating() != null ? request.getRating() : 4.5);
        hotel.setStartingPrice(request.getStartingPrice() != null ? request.getStartingPrice() : 0.0);
        hotel.setAmenities(request.getAmenities() != null ? new ArrayList<>(request.getAmenities()) : new ArrayList<>());
    }
}
