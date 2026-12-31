-- 리뷰에서 고른 가게의 좋은 점. 빵의 특징(review_tag)과 따로 센다. 값은 ShopPoint.java와 같다.
CREATE TABLE review_shop_point (
    review_id BIGINT NOT NULL,
    point VARCHAR(20) NOT NULL,

    PRIMARY KEY (review_id, point),

    CONSTRAINT chk_review_shop_point_value
        CHECK (point IN ('VARIETY', 'KIND', 'CLEAN', 'PARKING', 'PRICE', 'SEATING')),

    CONSTRAINT fk_review_shop_point_review
        FOREIGN KEY (review_id)
        REFERENCES review (id)
        ON DELETE CASCADE
);
