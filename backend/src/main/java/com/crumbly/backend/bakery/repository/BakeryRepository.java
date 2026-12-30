package com.crumbly.backend.bakery.repository;

import com.crumbly.backend.bakery.entity.Bakery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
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

    /** 리뷰가 하나라도 있는 빵집만 돌려준다. */
    @Query(value = "select bakery_id as bakeryId, avg(rating) as rating, count(*) as reviewCount from review group by bakery_id",
        nativeQuery = true)
    List<ReviewSummary> summarizeReviews();

    @Query(value = """
        select bakery.* from bakery
        join bakery_favorite favorite on favorite.bakery_id = bakery.id
        where favorite.user_id = :userId
        order by favorite.id desc
        """, nativeQuery = true)
    List<Bakery> findFavorites(long userId);

    /** 거의 동시에 두 번 눌러도 한 번만 저장한다. */
    @Modifying
    @Query(value = """
        insert into bakery_favorite (user_id, bakery_id) values (:userId, :bakeryId)
        on duplicate key update bakery_id = bakery_id
        """, nativeQuery = true)
    void addFavorite(long userId, long bakeryId);

    @Modifying
    @Query(value = "delete from bakery_favorite where user_id = :userId and bakery_id = :bakeryId", nativeQuery = true)
    void removeFavorite(long userId, long bakeryId);

    interface ReviewSummary {
        Long getBakeryId();

        BigDecimal getRating();

        Long getReviewCount();
    }
}
