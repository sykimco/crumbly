-- 관리자. 여기 있는 회원만 /api/admin을 쓸 수 있다.
CREATE TABLE admin_member (
    user_id BIGINT NOT NULL,
    -- 환경변수(CRUMBLY_ADMIN_EMAILS)로 받은 권한이면 NULL
    granted_by BIGINT NULL,
    granted_at DATETIME NOT NULL,

    PRIMARY KEY (user_id),
    CONSTRAINT fk_admin_member_user
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_admin_member_granted_by
        FOREIGN KEY (granted_by) REFERENCES users (id) ON DELETE SET NULL
);

-- 관리자가 숨긴 시각. NULL이면 보인다. 숨긴 글은 쓴 사람과 관리자만 볼 수 있다.
ALTER TABLE user_post ADD COLUMN hidden_at DATETIME NULL;
ALTER TABLE user_post_comment ADD COLUMN hidden_at DATETIME NULL;
ALTER TABLE course ADD COLUMN hidden_at DATETIME NULL;
ALTER TABLE course_comment ADD COLUMN hidden_at DATETIME NULL;
ALTER TABLE review ADD COLUMN hidden_at DATETIME NULL;

-- 관리자가 한 일. 대상이나 관리자가 없어져도 기록은 남도록 대상에는 외래키를 걸지 않는다.
CREATE TABLE admin_log (
    id BIGINT NOT NULL AUTO_INCREMENT,
    admin_id BIGINT NULL,
    action VARCHAR(30) NOT NULL,
    target_type VARCHAR(20) NOT NULL,
    target_id BIGINT NOT NULL,
    -- 그때의 제목이나 이름
    target_name VARCHAR(100) NOT NULL,
    reason VARCHAR(200) NULL,
    -- 관리자끼리만 보는 메모
    memo VARCHAR(300) NULL,
    created_at DATETIME NOT NULL,

    PRIMARY KEY (id),
    KEY ix_admin_log_target (target_type, target_id, id),
    CONSTRAINT fk_admin_log_admin
        FOREIGN KEY (admin_id) REFERENCES users (id) ON DELETE SET NULL
);

-- 관리자가 보낸 알림에는 문장을 그대로 담는다. 다른 알림은 NULL이다.
ALTER TABLE notification ADD COLUMN message VARCHAR(300) NULL;

-- 관리자가 살펴볼 글을 한 모양으로 모은다. '나만 보기' 코스와 그 댓글은 관리자에게도 보이지 않게 여기서 뺀다.
CREATE VIEW moderated_content AS
SELECT 'POST' AS content_type, post.id AS content_id, post.user_id AS author_id,
    post.title AS title, post.plain_text AS body, NULL AS rating,
    NULL AS parent_type, NULL AS parent_id, NULL AS parent_title,
    post.created_at AS created_at, post.hidden_at AS hidden_at
FROM user_post post
UNION ALL
SELECT 'COURSE', course.id, course.user_id,
    course.title, COALESCE(course.description, ''), NULL,
    NULL, NULL, NULL,
    course.created_at, course.hidden_at
FROM course
WHERE course.is_public
UNION ALL
SELECT 'POST_COMMENT', comment.id, comment.user_id,
    NULL, comment.content, NULL,
    'POST', post.id, post.title,
    comment.created_at, comment.hidden_at
FROM user_post_comment comment
JOIN user_post post ON post.id = comment.post_id
UNION ALL
SELECT 'COURSE_COMMENT', comment.id, comment.user_id,
    NULL, comment.content, NULL,
    'COURSE', course.id, course.title,
    comment.created_at, comment.hidden_at
FROM course_comment comment
JOIN course ON course.id = comment.course_id
WHERE course.is_public
UNION ALL
SELECT 'REVIEW', review.id, review.user_id,
    NULL, review.review_content, review.rating,
    'BAKERY', bakery.id, bakery.name,
    review.created_at, review.hidden_at
FROM review
JOIN bakery ON bakery.id = review.bakery_id;
