package com.hotelbooking.web.controller.admin;

import com.hotelbooking.web.entity.Booking;
import com.hotelbooking.web.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/bookings")
@RequiredArgsConstructor
public class AdminBookingController {

    private final BookingService adminBookingService;

    @GetMapping
    public List<Booking> getAllBookings() {
        return adminBookingService.getAllBookings();
    }

    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable Long id) {
        return adminBookingService.getBookingById(id);
    }

    @PutMapping("/{id}/status")
    public Booking updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        return adminBookingService.updateStatus(id, payload.getOrDefault("status", "CONFIRMED"));
    }
}
