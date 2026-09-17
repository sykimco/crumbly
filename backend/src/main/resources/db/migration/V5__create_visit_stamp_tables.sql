CREATE TABLE visit (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    bakery_id BIGINT NOT NULL,

    course_progress_id BIGINT NULL,
    course_bakery_id BIGINT NULL,

    visited_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT fk_visit_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_visit_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_visit_course_progress
        FOREIGN KEY (course_progress_id)
        REFERENCES course_progress (id)
        ON DELETE SET NULL,

    CONSTRAINT fk_visit_course_bakery
        FOREIGN KEY (course_bakery_id)
        REFERENCES course_bakery (id)
        ON DELETE SET NULL
);


CREATE TABLE stamp (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    bakery_id BIGINT NOT NULL,
    visit_id BIGINT NOT NULL,

    acquired_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT uk_stamp_user_bakery
        UNIQUE (user_id, bakery_id),

    CONSTRAINT uk_stamp_visit
        UNIQUE (visit_id),

    CONSTRAINT fk_stamp_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_stamp_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_stamp_visit
        FOREIGN KEY (visit_id)
        REFERENCES visit (id)
        ON DELETE CASCADE
);