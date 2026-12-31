-- 회원이 직접 올린 프로필 사진. 주소는 users.profile_image_url에 적는다.
CREATE TABLE user_photo (
    user_id BIGINT NOT NULL,
    image MEDIUMBLOB NOT NULL,

    PRIMARY KEY (user_id),

    CONSTRAINT fk_user_photo_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);
