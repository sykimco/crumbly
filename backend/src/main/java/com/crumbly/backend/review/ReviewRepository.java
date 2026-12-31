package com.crumbly.backend.review;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    /** 최근에 쓴 리뷰부터 */
    List<Review> findByBakeryIdOrderByIdDesc(long bakeryId);

    Optional<Review> findByIdAndBakeryId(long reviewId, long bakeryId);
}
