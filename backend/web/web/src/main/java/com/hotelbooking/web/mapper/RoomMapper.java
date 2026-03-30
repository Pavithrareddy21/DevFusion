package com.hotelbooking.web.mapper;

import com.hotelbooking.web.dto.response.RoomResponse;
import com.hotelbooking.web.entity.Room;

public class RoomMapper {

    private RoomMapper() {
    }

    public static RoomResponse toResponse(Room room) {
        return new RoomResponse(
                room.getId(),
                room.getType(),
                room.getPrice(),
                room.getAvailableRooms(),
                room.getHotel() != null ? room.getHotel().getId() : null
        );
    }
}