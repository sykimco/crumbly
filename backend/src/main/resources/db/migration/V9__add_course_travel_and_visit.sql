-- 코스를 만들 때 고르는 대표 이동수단과, 다녀온 뒤 남기는 기록을 저장한다.
ALTER TABLE course
    ADD COLUMN transportation VARCHAR(20) NOT NULL DEFAULT 'WALK' AFTER description,
    ADD COLUMN source_course_id BIGINT NULL AFTER estimated_minutes,
    ADD COLUMN visited_on DATE NULL AFTER source_course_id,
    ADD COLUMN is_tip_public BOOLEAN NOT NULL DEFAULT FALSE AFTER is_public,
    ADD COLUMN view_count INT NOT NULL DEFAULT 0 AFTER is_tip_public,

    ADD CONSTRAINT chk_course_transportation
        CHECK (transportation IN ('WALK', 'TRANSIT', 'CAR')),

    ADD CONSTRAINT fk_course_source
        FOREIGN KEY (source_course_id)
        REFERENCES course (id)
        ON DELETE SET NULL;

ALTER TABLE course_bakery
    ADD COLUMN arrived_at TIME NULL,
    ADD COLUMN wait_minutes INT NULL,
    ADD COLUMN tip VARCHAR(300) NULL,

    ADD CONSTRAINT chk_course_bakery_transportation
        CHECK (transportation_to_next IN ('WALK', 'TRANSIT', 'CAR')),

    ADD CONSTRAINT chk_course_bakery_wait_minutes
        CHECK (wait_minutes BETWEEN 0 AND 600);
