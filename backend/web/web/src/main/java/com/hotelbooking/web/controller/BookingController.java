package com.hotelbooking.web.controller;

import com.hotelbooking.web.dto.request.BookingRequest;
import com.hotelbooking.web.entity.Booking;
import com.hotelbooking.web.security.CustomUserDetails;
import com.hotelbooking.web.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public Booking createBooking(@Valid @RequestBody BookingRequest request,
                                 @AuthenticationPrincipal CustomUserDetails userDetails) {
        Long userId = request.getUserId() != null ? request.getUserId() : userDetails.getId();
        return bookingService.createBooking(userId, request);
    }

    @GetMapping("/user/{userId}")
    public List<Booking> getUserBookings(@PathVariable Long userId) {
        return bookingService.getBookingsByUser(userId);
    }

    @GetMapping("/my")
    public List<Booking> getMyBookings(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return bookingService.getBookingsByUser(userDetails.getId());
    }

    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable Long id) {
        return bookingService.getBookingById(id);
    }

    @PutMapping("/{id}/cancel")
    public Booking cancelBooking(@PathVariable Long id) {
        return bookingService.cancelBooking(id);
    }
}
