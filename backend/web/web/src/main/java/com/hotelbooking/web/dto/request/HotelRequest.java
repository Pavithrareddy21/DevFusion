package com.hotelbooking.web.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.util.List;

@Data
public class HotelRequest {
    @NotBlank(message = "Hotel name is required")
    private String name;

    private String location;
    @NotBlank(message = "City is required")
    private String city;
    @NotBlank(message = "Address is required")
    private String address;
    @NotBlank(message = "Description is required")
    private String description;
    private String imageUrl;
    @DecimalMin(value = "0.0", inclusive = true)
    @DecimalMax(value = "5.0", inclusive = true)
    private Double rating;
    @PositiveOrZero
    private Double startingPrice;
    private List<String> amenities;
}
