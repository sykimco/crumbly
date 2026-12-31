-- 글, 코스, 댓글, 리뷰를 쓰지 못하게 한 기록
CREATE TABLE user_restriction (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    admin_id BIGINT NULL,
    -- 제한된 회원에게 그대로 보여준다.
    reason VARCHAR(200) NOT NULL,
    started_at DATETIME NOT NULL,
    -- NULL이면 관리자가 풀 때까지
    ends_at DATETIME NULL,
    -- 끝나기 전에 관리자가 푼 시각
    lifted_at DATETIME NULL,

    PRIMARY KEY (id),
    KEY ix_user_restriction_user (user_id, id),
    CONSTRAINT fk_user_restriction_user
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_user_restriction_admin
        FOREIGN KEY (admin_id) REFERENCES users (id) ON DELETE SET NULL
);
