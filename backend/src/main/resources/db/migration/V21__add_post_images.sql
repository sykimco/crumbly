-- 글의 대표 사진과 본문 사진. 글을 쓰는 동안 먼저 올리므로, 게시하기 전에는 post_id가 NULL이다.
CREATE TABLE post_image (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    post_id BIGINT NULL,
    image MEDIUMBLOB NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT fk_post_image_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_post_image_post
        FOREIGN KEY (post_id)
        REFERENCES user_post (id)
        ON DELETE CASCADE
);

-- post_image도 user_post를 참조해서 외래키가 돌고 돌게 되므로 걸지 않는다. 글을 저장할 때 서버가 확인한다.
ALTER TABLE user_post
    ADD COLUMN cover_image_id BIGINT NULL;
