-- 프로필 그림. 값은 frontend/src/shared/lib/bread.ts의 빵 종류와 같다.
ALTER TABLE users
    ADD COLUMN avatar VARCHAR(20) NOT NULL DEFAULT 'morning' AFTER nickname,

    ADD CONSTRAINT chk_users_avatar
        CHECK (avatar IN ('morning', 'campagne', 'pastry', 'snack', 'cookie', 'cake'));

-- 처음 가입할 때 붙던 "crumbly-긴 문자"를 짧은 이름으로 바꾼다.
UPDATE users
SET nickname = CONCAT('빵친구', id)
WHERE nickname REGEXP '^crumbly-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$';


-- 좋아하는 빵은 V1의 user_preferred_bread_category에 저장한다.
CREATE TABLE user_taste_tag (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    name VARCHAR(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_user_taste_tag
        UNIQUE (user_id, name),

    CONSTRAINT fk_user_taste_tag_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);


CREATE TABLE course_comment (
    id BIGINT NOT NULL AUTO_INCREMENT,

    course_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,

    content VARCHAR(300) NOT NULL,

    -- 서버가 한국 시각으로 넣는다. edited_at은 고친 적이 없으면 NULL이다.
    created_at DATETIME NOT NULL,
    edited_at DATETIME NULL,

    PRIMARY KEY (id),

    CONSTRAINT fk_course_comment_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_course_comment_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);
