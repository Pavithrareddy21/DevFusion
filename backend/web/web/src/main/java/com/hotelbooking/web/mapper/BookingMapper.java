package com.hotelbooking.web.mapper;

import com.hotelbooking.web.dto.response.BookingResponse;
import com.hotelbooking.web.entity.Booking;

public class BookingMapper {

    private BookingMapper() {
    }

    public static BookingResponse toResponse(Booking booking) {
        return new BookingResponse(
                booking.getId(),
                booking.getCheckIn(),
                booking.getCheckOut(),
                booking.getTotalPrice(),
                booking.getStatus().name(),
                booking.getUser() != null ? booking.getUser().getId() : null,
                booking.getRoom() != null ? booking.getRoom().getId() : null
        );
    }
}