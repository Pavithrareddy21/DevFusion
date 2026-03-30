package com.hotelbooking.web.repository;

import com.hotelbooking.web.entity.Amenity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AmenityRepository extends JpaRepository<Amenity, Long> {

    // Find amenity by name
    Optional<Amenity> findByName(String name);

    // Search amenities by partial name (optional feature)
    List<Amenity> findByNameContainingIgnoreCase(String name);
}