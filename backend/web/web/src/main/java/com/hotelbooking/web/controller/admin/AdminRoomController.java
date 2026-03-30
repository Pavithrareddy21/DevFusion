package com.hotelbooking.web.controller.admin;

import com.hotelbooking.web.dto.request.RoomRequest;
import com.hotelbooking.web.entity.Room;
import com.hotelbooking.web.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/rooms")
@RequiredArgsConstructor
public class AdminRoomController {

    private final RoomService adminRoomService;

    @GetMapping
    public List<Room> getAllRooms() {
        return adminRoomService.getAllRooms();
    }

    @GetMapping("/hotel/{hotelId}")
    public List<Room> getRoomsByHotel(@PathVariable Long hotelId) {
        return adminRoomService.getRoomsByHotel(hotelId);
    }

    @PostMapping
    public Room createRoom(@Valid @RequestBody RoomRequest request) {
        return adminRoomService.createRoom(request);
    }

    @PutMapping("/{id}")
    public Room updateRoom(@PathVariable Long id, @Valid @RequestBody RoomRequest request) {
        return adminRoomService.updateRoom(id, request);
    }

    @DeleteMapping("/{id}")
    public String deleteRoom(@PathVariable Long id) {
        adminRoomService.deleteRoom(id);
        return "Room deleted successfully";
    }
}
