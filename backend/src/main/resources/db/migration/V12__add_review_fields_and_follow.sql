-- 리뷰에 먹은 빵 종류와 고친 시각을 더하고, 한 사람이 빵집마다 리뷰를 하나만 쓰게 한다.
-- 빵 종류의 값은 V11의 users.avatar와 같다. 특징 태그는 V4의 review_tag에 저장한다.
ALTER TABLE review
    ADD COLUMN bread_kind VARCHAR(20) NULL AFTER rating,
    ADD COLUMN edited_at DATETIME NULL,

    ADD CONSTRAINT chk_review_bread_kind
        CHECK (bread_kind IN ('morning', 'campagne', 'pastry', 'snack', 'cookie', 'cake')),

    ADD CONSTRAINT uk_review_user_bakery
        UNIQUE (user_id, bakery_id);


-- follower_id가 following_id를 팔로우한다.
CREATE TABLE user_follow (
    id BIGINT NOT NULL AUTO_INCREMENT,

    follower_id BIGINT NOT NULL,
    following_id BIGINT NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT uk_user_follow
        UNIQUE (follower_id, following_id),

    CONSTRAINT chk_user_follow_self
        CHECK (follower_id <> following_id),

    CONSTRAINT fk_user_follow_follower
        FOREIGN KEY (follower_id)
        REFERENCES users (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_user_follow_following
        FOREIGN KEY (following_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);
