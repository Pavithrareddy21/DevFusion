package com.hotelbooking.web.mapper;

import com.hotelbooking.web.dto.response.HotelResponse;
import com.hotelbooking.web.entity.Hotel;

public class HotelMapper {

    private HotelMapper() {
    }

    public static HotelResponse toResponse(Hotel hotel) {
        return new HotelResponse(
                hotel.getId(),
                hotel.getName(),
                hotel.getLocation(),
                hotel.getDescription()
        );
    }
}