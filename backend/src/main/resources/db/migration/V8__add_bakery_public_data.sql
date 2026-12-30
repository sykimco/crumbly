-- 공공데이터(행정안전부 제과점영업)에서 받은 빵집을 구분하고 폐업 여부를 기록한다.
-- public_data_id가 NULL이면 공공데이터가 아닌 빵집(V7의 예시 빵집)이다.
ALTER TABLE bakery
    MODIFY COLUMN name VARCHAR(100) NOT NULL,
    ADD COLUMN public_data_id VARCHAR(50) NULL,
    ADD COLUMN closed_at DATETIME NULL,
    ADD CONSTRAINT uk_bakery_public_data_id UNIQUE (public_data_id);
