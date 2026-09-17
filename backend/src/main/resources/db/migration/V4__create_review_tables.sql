CREATE TABLE review (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,
    bakery_id BIGINT NOT NULL,

    rating DECIMAL(2,1) NOT NULL,
    review_content TEXT NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT chk_review_rating
        CHECK (rating BETWEEN 1 AND 5),

    CONSTRAINT fk_review_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_review_bakery
        FOREIGN KEY (bakery_id)
        REFERENCES bakery (id)
        ON DELETE RESTRICT
);


CREATE TABLE review_image (
    id BIGINT NOT NULL AUTO_INCREMENT,

    review_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    sort_order TINYINT NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_review_image_order
        UNIQUE (review_id, sort_order),

    CONSTRAINT chk_review_image_sort_order
        CHECK (sort_order BETWEEN 1 AND 5),

    CONSTRAINT fk_review_image_review
        FOREIGN KEY (review_id)
        REFERENCES review (id)
        ON DELETE CASCADE
);


CREATE TABLE review_tag (
    id BIGINT NOT NULL AUTO_INCREMENT,

    name VARCHAR(30) NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_review_tag_name
        UNIQUE (name)
);


CREATE TABLE review_tag_map (
    id BIGINT NOT NULL AUTO_INCREMENT,

    review_id BIGINT NOT NULL,
    review_tag_id BIGINT NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_review_tag_map
        UNIQUE (review_id, review_tag_id),

    CONSTRAINT fk_review_tag_map_review
        FOREIGN KEY (review_id)
        REFERENCES review (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_review_tag_map_tag
        FOREIGN KEY (review_tag_id)
        REFERENCES review_tag (id)
        ON DELETE CASCADE
);


CREATE TABLE review_bread (
    id BIGINT NOT NULL AUTO_INCREMENT,

    review_id BIGINT NOT NULL,
    bread_id BIGINT NOT NULL,

    PRIMARY KEY (id),

    CONSTRAINT uk_review_bread
        UNIQUE (review_id, bread_id),

    CONSTRAINT fk_review_bread_review
        FOREIGN KEY (review_id)
        REFERENCES review (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_review_bread_bread
        FOREIGN KEY (bread_id)
        REFERENCES bread (id)
        ON DELETE RESTRICT
);