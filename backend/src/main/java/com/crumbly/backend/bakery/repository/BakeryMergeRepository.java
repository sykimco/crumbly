package com.crumbly.backend.bakery.repository;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

import java.util.List;

/** 따로 저장했던 빵집을 다른 빵집에 합친다. */
@Repository
public class BakeryMergeRepository {

    private static final List<String> RECORDS = List.of("bakery_favorite", "review", "course_bakery", "visit", "stamp", "bakery_alias");

    private final JdbcClient jdbc;

    public BakeryMergeRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /**
     * 찜, 리뷰, 코스를 옮기고 지운다.
     * 한 사람이 두 곳에 모두 리뷰를 썼거나 한 코스에 두 곳이 다 있으면 옮길 수 없으므로, 기록을 지키려고 빵집을 남기고 false를 돌려준다.
     */
    public boolean merge(long fromId, long toId) {
        for (String table : RECORDS) {
            jdbc.sql("UPDATE IGNORE " + table + " SET bakery_id = :toId WHERE bakery_id = :fromId")
                .param("toId", toId).param("fromId", fromId).update();
        }
        // 남은 찜은 대표 빵집도 찜한 사람의 것이라 함께 지워져도 된다.
        return jdbc.sql("""
                DELETE FROM bakery WHERE id = :fromId
                    AND NOT EXISTS (SELECT 1 FROM review WHERE bakery_id = :fromId)
                    AND NOT EXISTS (SELECT 1 FROM course_bakery WHERE bakery_id = :fromId)
                    AND NOT EXISTS (SELECT 1 FROM visit WHERE bakery_id = :fromId)
                    AND NOT EXISTS (SELECT 1 FROM stamp WHERE bakery_id = :fromId)
                """)
            .param("fromId", fromId).update() == 1;
    }
}
