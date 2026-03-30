package com.hotelbooking.web.service;

import com.hotelbooking.web.dto.request.BookingRequest;
import com.hotelbooking.web.entity.*;
import com.hotelbooking.web.exception.BadRequestException;
import com.hotelbooking.web.exception.ResourceNotFoundException;
import com.hotelbooking.web.repository.BookingRepository;
import com.hotelbooking.web.repository.RoomRepository;
import com.hotelbooking.web.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;

    public Booking createBooking(Long userId, BookingRequest request) {
        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));

        if (!Boolean.TRUE.equals(room.getAvailable()) || room.getAvailableRooms() <= 0) {
            throw new BadRequestException("No rooms available");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (request.getCheckIn() == null || request.getCheckOut() == null || !request.getCheckOut().isAfter(request.getCheckIn())) {
            throw new BadRequestException("Check-out date must be after check-in date");
        }

        long overlappingBookings = bookingRepository
                .countByRoomIdAndStatusNotAndCheckInLessThanAndCheckOutGreaterThan(
                        room.getId(),
                        BookingStatus.CANCELLED,
                        request.getCheckOut(),
                        request.getCheckIn()
                );

        int totalInventory = room.getAvailableRooms() > 0 ? room.getAvailableRooms() : 1;
        if (overlappingBookings >= totalInventory) {
            throw new BadRequestException("Selected room is already booked for the chosen dates");
        }

        long nights = ChronoUnit.DAYS.between(request.getCheckIn(), request.getCheckOut());
        double nightlyPrice = room.getPricePerNight() != null ? room.getPricePerNight() : (room.getPrice() != null ? room.getPrice() : 0.0);

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setRoom(room);
        booking.setCheckIn(request.getCheckIn());
        booking.setCheckOut(request.getCheckOut());
        booking.setGuests(request.getGuests() != null ? request.getGuests() : 1);
        booking.setSpecialRequests(request.getSpecialRequests());
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setTotalPrice(nights * nightlyPrice);

        room.setAvailable(true);
        roomRepository.save(room);

        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long bookingId) {
        return bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
    }

    public Booking cancelBooking(Long bookingId) {
        Booking booking = getBookingById(bookingId);
        booking.setStatus(BookingStatus.CANCELLED);

        Room room = booking.getRoom();
        room.setAvailable(true);
        roomRepository.save(room);

        return bookingRepository.save(booking);
    }

    public Booking updateStatus(Long bookingId, String status) {
        Booking booking = getBookingById(bookingId);
        booking.setStatus(BookingStatus.valueOf(status.toUpperCase()));
        return bookingRepository.save(booking);
    }
}
