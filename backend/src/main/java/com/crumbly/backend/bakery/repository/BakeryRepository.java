package com.crumbly.backend.bakery.repository;

import com.crumbly.backend.bakery.entity.Bakery;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BakeryRepository extends JpaRepository<Bakery, Long> {
}