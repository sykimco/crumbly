-- 빵 종류를 대표 빵 이름 대신 분류 이름으로 바꾼다. 값은 BreadKind.java, frontend의 bread.ts와 같다.
--   morning → soft_bread        식빵·모닝빵
--   campagne → artisan_bread    식사빵·하드계열
--   pastry (그대로)             페이스트리
--   snack → savory_bread        간식·조리빵
--   cookie → baked_treats       구움과자
--   cake → cakes_desserts       케이크·디저트

-- 옛 이름만 받는 제약을 먼저 뺀다.
ALTER TABLE users DROP CHECK chk_users_avatar;
ALTER TABLE review DROP CHECK chk_review_bread_kind;


-- 프로필 그림
UPDATE users
SET avatar = CASE avatar
    WHEN 'morning' THEN 'soft_bread'
    WHEN 'campagne' THEN 'artisan_bread'
    WHEN 'snack' THEN 'savory_bread'
    WHEN 'cookie' THEN 'baked_treats'
    WHEN 'cake' THEN 'cakes_desserts'
    ELSE avatar
END;

-- 좋아하는 빵
UPDATE user_preferred_bread_category
SET bread_category = CASE bread_category
    WHEN 'morning' THEN 'soft_bread'
    WHEN 'campagne' THEN 'artisan_bread'
    WHEN 'snack' THEN 'savory_bread'
    WHEN 'cookie' THEN 'baked_treats'
    WHEN 'cake' THEN 'cakes_desserts'
    ELSE bread_category
END;

-- 리뷰에서 고른 빵 종류
UPDATE review
SET bread_kind = CASE bread_kind
    WHEN 'morning' THEN 'soft_bread'
    WHEN 'campagne' THEN 'artisan_bread'
    WHEN 'snack' THEN 'savory_bread'
    WHEN 'cookie' THEN 'baked_treats'
    WHEN 'cake' THEN 'cakes_desserts'
    ELSE bread_kind
END;


ALTER TABLE users
    ALTER COLUMN avatar SET DEFAULT 'soft_bread',

    ADD CONSTRAINT chk_users_avatar
        CHECK (avatar IN ('soft_bread', 'artisan_bread', 'pastry', 'savory_bread', 'baked_treats', 'cakes_desserts'));

ALTER TABLE review
    ADD CONSTRAINT chk_review_bread_kind
        CHECK (bread_kind IN ('soft_bread', 'artisan_bread', 'pastry', 'savory_bread', 'baked_treats', 'cakes_desserts'));
