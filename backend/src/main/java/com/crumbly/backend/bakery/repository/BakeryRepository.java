package com.crumbly.backend.bakery.repository;

import com.crumbly.backend.bakery.entity.Bakery;
import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.Collection;
import java.util.List;

public interface BakeryRepository extends JpaRepository<Bakery, Long> {

    /** 영업 중인 빵집을 이름순으로 찾는다. pattern은 "대전 중구 빵집"처럼 지역과 이름을 이은 글과 맞추고, null이면 보지 않는다. */
    @Query("""
        select bakery from Bakery bakery
        where bakery.closedAt is null and not bakery.franchise
          and (:region is null or bakery.region = :region)
          and (:pattern is null
              or concat(bakery.region, ' ', bakery.district, ' ', bakery.name) like :pattern escape '!')
        order by bakery.name, bakery.id
        """)
    List<Bakery> findOpen(String region, String pattern, Limit limit);

    @Query("select bakery from Bakery bakery where bakery.id in :bakeryIds and bakery.closedAt is null and not bakery.franchise")
    List<Bakery> findOpenByIds(Collection<Long> bakeryIds);

    /** 시·도마다 영업 중인 빵집 수 */
    @Query("""
        select bakery.region as region, count(bakery.id) as total from Bakery bakery
        where bakery.closedAt is null and not bakery.franchise group by bakery.region
        """)
    List<RegionCount> countOpenByRegion();

    /** 가까운 순서로 찾는다. 가까운 곳만 고르면 되므로 평면 거리로 충분하다. */
    @Query(value = """
        select bakery.* from bakery
        join bakery origin on origin.id = :bakeryId
        where bakery.closed_at is null and not bakery.is_franchise and bakery.id <> origin.id
        order by power(bakery.latitude - origin.latitude, 2)
            + power((bakery.longitude - origin.longitude) * cos(radians(origin.latitude)), 2)
        limit :size
        """, nativeQuery = true)
    List<Bakery> findNearby(long bakeryId, int size);

    /** 관리자가 고칠 빵집을 찾는다. 문을 닫은 곳과 프랜차이즈도 나온다. */
    @Query("""
        select bakery from Bakery bakery
        where bakery.name like :pattern escape '!' or bakery.address like :pattern escape '!'
        order by bakery.name, bakery.id
        """)
    List<Bakery> findAnyByNameOrAddress(String pattern, Limit limit);

    List<Bakery> findByPublicDataIdIsNotNull();

    boolean existsByPublicDataIdIsNotNullAndRegionNot(String region);

    /** 리뷰가 하나라도 있는 빵집만 돌려준다. */
    @Query(value = "select bakery_id as bakeryId, avg(rating) as rating, count(*) as reviewCount"
        + " from review where hidden_at is null group by bakery_id",
        nativeQuery = true)
    List<ReviewSummary> summarizeReviews();

    /** 빵집마다 리뷰에서 많이 고른 빵 종류부터 */
    @Query(value = """
        select review.bakery_id as bakeryId, eaten.kind as kind from review
        join review_bread_kind eaten on eaten.review_id = review.id
        where review.hidden_at is null
        group by review.bakery_id, eaten.kind
        order by review.bakery_id, count(*) desc, eaten.kind
        """, nativeQuery = true)
    List<EatenKind> findEatenKinds();

    /** 리뷰에 적힌 대기시간의 평균. bakeryId가 null이면 기록이 있는 모든 빵집을 찾는다. */
    @Query(value = """
        select bakery_id as bakeryId, avg(wait_minutes) as minutes, count(*) as recordCount
        from review
        where hidden_at is null and wait_minutes is not null and (:bakeryId is null or bakery_id = :bakeryId)
        group by bakery_id
        """, nativeQuery = true)
    List<AverageWait> averageWaits(Long bakeryId);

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

    interface AverageWait {
        Long getBakeryId();

        BigDecimal getMinutes();

        Long getRecordCount();
    }

    interface EatenKind {
        Long getBakeryId();

        String getKind();
    }

    interface RegionCount {
        String getRegion();

        Long getTotal();
    }
}
