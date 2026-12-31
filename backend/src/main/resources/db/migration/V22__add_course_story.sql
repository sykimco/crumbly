-- 코스에도 글처럼 서식과 사진을 넣는다. 글의 사진을 담던 표를 코스와 함께 쓴다.
RENAME TABLE post_image TO content_image;

ALTER TABLE content_image
    ADD COLUMN course_id BIGINT NULL AFTER post_id,
    ADD CONSTRAINT fk_content_image_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE;

-- content는 편집기가 만든 서식 있는 글(JSON)이고, description에는 같은 글에서 서식을 뺀 것을 둔다.
-- content가 NULL이면 서식이 없던 때의 소개 글이라 description을 그대로 보여준다.
ALTER TABLE course
    ADD COLUMN content MEDIUMTEXT NULL,
    ADD COLUMN cover_image_id BIGINT NULL;

-- 이미 올린 대표 사진을 옮긴다.
INSERT INTO content_image (user_id, course_id, image)
SELECT course.user_id, course.id, course_cover.image
FROM course_cover JOIN course ON course.id = course_cover.course_id;

UPDATE course JOIN content_image ON content_image.course_id = course.id
SET course.cover_image_id = content_image.id;

DROP TABLE course_cover;

ALTER TABLE course
    DROP COLUMN cover_image_url;
