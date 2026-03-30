package com.hotelbooking.web.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BookingResponse {
    private Long id;
    private LocalDate checkIn;
    private LocalDate checkOut;
    private double totalPrice;
    private String status;
    private Long userId;
    private Long roomId;
}