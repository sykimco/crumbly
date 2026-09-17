CREATE TABLE bakery (
    id BIGINT NOT NULL AUTO_INCREMENT,

    name VARCHAR(50) NOT NULL,
    address VARCHAR(255) NOT NULL,
    district VARCHAR(20) NOT NULL,
    phone_number VARCHAR(30) NULL,

    image_url VARCHAR(500) NULL,
    stamp_image_url VARCHAR(500) NULL,

    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(10,7) NOT NULL,

    description TEXT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id)
);


CREATE TABLE bakery_business_hour (
    id BIGINT NOT NULL AUTO_INCREMENT,

    bakery_id BIGINT NOT NULL,
    day_of_week VARCHAR(10) NOT NULL,

    open_time TIME NULL,
    close_time TIME NULL,
    is_closed BOOLEAN NOT NULL DEFAULT FALSE,

    PRIMARY KEY (id),

    CONSTRAINT uk_bakery_business_hour
        UNIQUE (bakery_id, day_of_week),

    CONSTRAINT fk_bakery_business_hour_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE CASCADE
);


CREATE TABLE bread (
    id BIGINT NOT NULL AUTO_INCREMENT,

    name VARCHAR(50) NOT NULL,
    category VARCHAR(50) NOT NULL,
    bakery_id BIGINT NOT NULL,
    image_url VARCHAR(500) NULL,

    PRIMARY KEY (id),

    CONSTRAINT fk_bread_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE CASCADE
);


CREATE TABLE bakery_features (
    id BIGINT NOT NULL AUTO_INCREMENT,

    bakery_id BIGINT NOT NULL,
    bakery_type VARCHAR(50) NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_bakery_features
        UNIQUE (bakery_id, bakery_type),

    CONSTRAINT fk_bakery_features_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE CASCADE
);


CREATE TABLE bakery_favorite (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    bakery_id BIGINT NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT uk_bakery_favorite
        UNIQUE (user_id, bakery_id),

    CONSTRAINT fk_bakery_favorite_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_bakery_favorite_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE CASCADE
);