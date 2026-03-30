package com.hotelbooking.web.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class BookingRequest {

    private Long userId;

    @NotNull
    private Long roomId;

    @NotNull
    @JsonAlias("checkInDate")
    private LocalDate checkIn;

    @NotNull
    @JsonAlias("checkOutDate")
    private LocalDate checkOut;

    @Min(1)
    private Integer guests;

    private String specialRequests;
}
