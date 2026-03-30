package com.hotelbooking.web.service;

import com.hotelbooking.web.dto.request.RoomRequest;
import com.hotelbooking.web.entity.Hotel;
import com.hotelbooking.web.entity.Room;
import com.hotelbooking.web.exception.ResourceNotFoundException;
import com.hotelbooking.web.repository.HotelRepository;
import com.hotelbooking.web.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;
    private final HotelRepository hotelRepository;

    public Room createRoom(RoomRequest request) {
        Room room = new Room();
        applyRequest(room, request);
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, RoomRequest request) {
        Room room = getRoomById(id);
        applyRequest(room, request);
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        roomRepository.deleteById(id);
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));
    }

    public List<Room> getRoomsByHotel(Long hotelId) {
        return roomRepository.findByHotelId(hotelId);
    }

    public List<Room> getAvailableRooms(Long hotelId) {
        return roomRepository.findByHotelId(hotelId).stream()
                .filter(room -> Boolean.TRUE.equals(room.getAvailable()))
                .filter(room -> room.getAvailableRooms() > 0)
                .toList();
    }

    private void applyRequest(Room room, RoomRequest request) {
        Hotel hotel = hotelRepository.findById(request.getHotelId())
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found"));

        room.setHotel(hotel);
        room.setType(request.getType());
        room.setRoomNumber(request.getRoomNumber());
        room.setCapacity(request.getCapacity() != null ? request.getCapacity() : 2);
        Double effectivePrice = request.getPricePerNight() != null ? request.getPricePerNight() : request.getPrice();
        room.setPrice(effectivePrice);
        room.setPricePerNight(effectivePrice);
        room.setAvailableRooms(request.getAvailableRooms() != null ? request.getAvailableRooms() : 1);
        room.setAvailable(request.getAvailable() != null ? request.getAvailable() : room.getAvailableRooms() > 0);
        room.setImageUrl(request.getImageUrl());
        room.setDescription(request.getDescription());
        room.setAmenities(request.getAmenities() != null ? new ArrayList<>(request.getAmenities()) : new ArrayList<>());
    }
}
