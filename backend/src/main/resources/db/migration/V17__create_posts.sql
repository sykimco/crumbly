-- 커뮤니티와 프로필에 보이는 글
CREATE TABLE user_post (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    title VARCHAR(50) NOT NULL,

    -- 편집기가 만든 서식 있는 글(JSON)과, 목록에 미리 보여줄 서식 없는 글
    content MEDIUMTEXT NOT NULL,
    plain_text TEXT NOT NULL,

    -- 붙인 코스를 지워도 글은 남는다.
    course_id BIGINT NULL,

    -- 서버가 한국 시각으로 넣는다. edited_at은 고친 적이 없으면 NULL이다.
    created_at DATETIME NOT NULL,
    edited_at DATETIME NULL,

    PRIMARY KEY (id),

    CONSTRAINT fk_user_post_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_user_post_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE SET NULL
);

CREATE TABLE user_post_link (
    post_id BIGINT NOT NULL,
    link_order INT NOT NULL,
    url VARCHAR(500) NOT NULL,

    PRIMARY KEY (post_id, link_order),

    CONSTRAINT fk_user_post_link_post
        FOREIGN KEY (post_id)
        REFERENCES user_post (id)
        ON DELETE CASCADE
);

CREATE TABLE user_post_like (
    post_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (post_id, user_id),

    CONSTRAINT fk_user_post_like_post
        FOREIGN KEY (post_id)
        REFERENCES user_post (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_user_post_like_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);

CREATE TABLE user_post_comment (
    id BIGINT NOT NULL AUTO_INCREMENT,

    post_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    content VARCHAR(300) NOT NULL,
    created_at DATETIME NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT fk_user_post_comment_post
        FOREIGN KEY (post_id)
        REFERENCES user_post (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_user_post_comment_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);
