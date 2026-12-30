package com.crumbly.backend.bakery.repository;

import com.crumbly.backend.bakery.entity.Bakery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface BakeryRepository extends JpaRepository<Bakery, Long> {

    /** 영업 중인 빵집을 이름순으로 찾는다. 조건이 null이면 그 조건은 보지 않는다. */
    @Query("""
        select bakery from Bakery bakery
        where bakery.closedAt is null
          and (:keyword is null or locate(:keyword, bakery.name) > 0)
          and (:district is null or bakery.district = :district)
        order by bakery.name, bakery.id
        """)
    List<Bakery> findOpen(String keyword, String district);

    List<Bakery> findByPublicDataIdIsNotNull();

    boolean existsByPublicDataIdIsNotNull();
}
