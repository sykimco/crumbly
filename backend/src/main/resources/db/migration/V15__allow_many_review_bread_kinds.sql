-- 리뷰 하나에 먹은 빵 종류를 여러 개 고를 수 있게 따로 담는다. 값은 BreadKind.java와 같다.
CREATE TABLE review_bread_kind (
    review_id BIGINT NOT NULL,
    kind VARCHAR(20) NOT NULL,

    PRIMARY KEY (review_id, kind),

    CONSTRAINT chk_review_bread_kind_value
        CHECK (kind IN ('soft_bread', 'artisan_bread', 'pastry', 'savory_bread', 'baked_treats', 'cakes_desserts')),

    CONSTRAINT fk_review_bread_kind_review
        FOREIGN KEY (review_id)
        REFERENCES review (id)
        ON DELETE CASCADE
);

-- 하나만 고르던 때의 값을 옮긴 뒤 옛 칸을 지운다.
INSERT INTO review_bread_kind (review_id, kind)
SELECT id, bread_kind FROM review WHERE bread_kind IS NOT NULL;

ALTER TABLE review
    DROP CHECK chk_review_bread_kind,
    DROP COLUMN bread_kind;
