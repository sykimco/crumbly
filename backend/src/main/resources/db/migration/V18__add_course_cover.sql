-- 코스마다 대표 사진 하나. 목록을 읽을 때 사진까지 불러오지 않도록 course와 나눈다.
CREATE TABLE course_cover (
    course_id BIGINT NOT NULL,
    image MEDIUMBLOB NOT NULL,

    PRIMARY KEY (course_id),

    CONSTRAINT fk_course_cover_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE
);
