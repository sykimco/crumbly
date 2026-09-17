CREATE TABLE course (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,

    title VARCHAR(50) NOT NULL,
    description TEXT NULL,

    estimated_minutes INT NOT NULL DEFAULT 0,

    is_public BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT',

    category VARCHAR(30) NULL,
    cover_image_url VARCHAR(500) NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT chk_course_estimated_minutes
        CHECK (estimated_minutes >= 0),

    CONSTRAINT chk_course_status
        CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),

    CONSTRAINT fk_course_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);


CREATE TABLE course_bakery (
    id BIGINT NOT NULL AUTO_INCREMENT,

    course_id BIGINT NOT NULL,
    bakery_id BIGINT NOT NULL,

    visit_order INT NOT NULL,

    transportation_to_next VARCHAR(20) NULL,
    travel_minutes_to_next INT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_course_bakery
        UNIQUE (course_id, bakery_id),

    CONSTRAINT uk_course_visit_order
        UNIQUE (course_id, visit_order),

    CONSTRAINT chk_course_bakery_visit_order
        CHECK (visit_order > 0),

    CONSTRAINT chk_course_bakery_travel_minutes
        CHECK (
            travel_minutes_to_next IS NULL
            OR travel_minutes_to_next >= 0
        ),

    CONSTRAINT fk_course_bakery_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_course_bakery_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE RESTRICT
);


CREATE TABLE course_tag (
    id BIGINT NOT NULL AUTO_INCREMENT,

    name VARCHAR(30) NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_course_tag_name
        UNIQUE (name)
);


CREATE TABLE course_tag_map (
    id BIGINT NOT NULL AUTO_INCREMENT,

    course_id BIGINT NOT NULL,
    course_tag_id BIGINT NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_course_tag_map
        UNIQUE (course_id, course_tag_id),

    CONSTRAINT fk_course_tag_map_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_course_tag_map_tag
        FOREIGN KEY (course_tag_id)
        REFERENCES course_tag (id)
        ON DELETE CASCADE
);


CREATE TABLE course_like (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT uk_course_like
        UNIQUE (user_id, course_id),

    CONSTRAINT fk_course_like_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_course_like_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE
);


CREATE TABLE course_bookmark (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT uk_course_bookmark
        UNIQUE (user_id, course_id),

    CONSTRAINT fk_course_bookmark_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_course_bookmark_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE
);


CREATE TABLE course_progress (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'IN_PROGRESS',

    started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_course_progress
        UNIQUE (user_id, course_id),

    CONSTRAINT chk_course_progress_status
        CHECK (
            status IN (
                'IN_PROGRESS',
                'COMPLETED',
                'CANCELLED'
            )
        ),

    CONSTRAINT fk_course_progress_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_course_progress_course
        FOREIGN KEY (course_id)
        REFERENCES course (id)
        ON DELETE CASCADE
);