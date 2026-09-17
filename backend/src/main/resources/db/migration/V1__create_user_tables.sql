CREATE TABLE users (
    id BIGINT NOT NULL AUTO_INCREMENT,

    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,

    name VARCHAR(50) NOT NULL,
    nickname VARCHAR(50) NOT NULL,

    profile_image_url VARCHAR(500) NULL,
    introduction VARCHAR(100) NULL,

    course_notification_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    bakery_notification_enabled BOOLEAN NOT NULL DEFAULT TRUE,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT uk_users_email
        UNIQUE (email),

    CONSTRAINT uk_users_nickname
        UNIQUE (nickname)
);


CREATE TABLE user_preferred_region (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    region_code VARCHAR(20) NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_user_preferred_region
        UNIQUE (user_id, region_code),

    CONSTRAINT fk_user_preferred_region_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);


CREATE TABLE user_preferred_bread_category (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    bread_category VARCHAR(50) NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_user_preferred_bread_category
        UNIQUE (user_id, bread_category),

    CONSTRAINT fk_user_preferred_bread_category_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
);