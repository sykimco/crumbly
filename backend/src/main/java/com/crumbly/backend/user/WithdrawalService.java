package com.crumbly.backend.user;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** 탈퇴한 회원과 그 사람이 남긴 것을 모두 지운다. */
@Service
public class WithdrawalService {

    /** 여기 없는 표는 users, course, user_post, review를 지울 때 외래키 설정(ON DELETE CASCADE)으로 함께 지워진다. */
    private static final List<String> STEPS = List.of(
        // 다른 사람이 가져간 코스는 그 사람의 것이라 남기고, 원본 표시만 지운다.
        """
        UPDATE course taken JOIN course mine ON mine.id = taken.source_course_id
        SET taken.source_course_id = NULL WHERE mine.user_id = :userId
        """,
        "DELETE FROM user_post WHERE user_id = :userId",
        "DELETE FROM course WHERE user_id = :userId",
        // 아래 세 표는 외래키가 RESTRICT라서 먼저 지우지 않으면 회원을 지울 수 없다.
        "DELETE FROM stamp WHERE user_id = :userId",
        "DELETE FROM visit WHERE user_id = :userId",
        "DELETE FROM review WHERE user_id = :userId",
        "DELETE FROM users WHERE id = :userId");

    private final JdbcClient jdbc;

    public WithdrawalService(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** 하나라도 실패하면 아무것도 지우지 않는다. */
    @Transactional
    public void withdraw(long userId) {
        STEPS.forEach(sql -> jdbc.sql(sql).param("userId", userId).update());
    }
}
