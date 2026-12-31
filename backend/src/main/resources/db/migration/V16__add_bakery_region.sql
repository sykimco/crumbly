-- 전국의 빵집을 받는다. 중구처럼 여러 도시에 있는 이름이 많아 시·도를 따로 둔다.
-- 지금까지 받은 빵집은 모두 대전에 있다. 세종처럼 시·군·구가 없는 곳의 district는 빈 문자열이다.
ALTER TABLE bakery
    ADD COLUMN region VARCHAR(10) NOT NULL DEFAULT '대전',
    ADD COLUMN is_franchise BOOLEAN NOT NULL DEFAULT FALSE,
    ADD INDEX idx_bakery_region (region);

ALTER TABLE bakery
    ALTER COLUMN region DROP DEFAULT;
