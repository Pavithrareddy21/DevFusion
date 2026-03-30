package com.hotelbooking.web.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.util.List;

@Data
public class RoomRequest {

    @NotBlank
    private String type;

    private String roomNumber;

    @Min(value = 1, message = "Capacity must be at least 1")
    private Integer capacity;

    @Positive(message = "Price must be positive")
    private Double price;

    @Positive(message = "Price per night must be positive")
    private Double pricePerNight;

    @Min(value = 0, message = "Available rooms cannot be negative")
    private Integer availableRooms;

    private Boolean available;
    private String imageUrl;
    private String description;
    private List<String> amenities;

    @NotNull
    private Long hotelId;
}
