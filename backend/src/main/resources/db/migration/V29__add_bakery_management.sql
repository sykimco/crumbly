-- 공공데이터를 받은 기록
CREATE TABLE bakery_sync_run (
    id BIGINT NOT NULL AUTO_INCREMENT,
    started_at DATETIME NOT NULL,
    finished_at DATETIME NOT NULL,
    succeeded BOOLEAN NOT NULL,
    open_count INT NOT NULL DEFAULT 0,
    added_count INT NOT NULL DEFAULT 0,
    closed_count INT NOT NULL DEFAULT 0,
    merged_count INT NOT NULL DEFAULT 0,
    skipped_count INT NOT NULL DEFAULT 0,
    error VARCHAR(300) NULL,

    PRIMARY KEY (id)
);

-- 마지막으로 받았을 때 이름, 주소, 좌표가 온전하지 않아 저장하지 못한 빵집
CREATE TABLE bakery_sync_skip (
    public_data_id VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    address VARCHAR(255) NOT NULL,
    reason VARCHAR(20) NOT NULL,

    PRIMARY KEY (public_data_id)
);

-- 관리자가 직접 고친 값. NULL인 칸은 공공데이터를 따른다. 전화번호를 지웠으면 빈 문자열이다.
CREATE TABLE bakery_correction (
    bakery_id BIGINT NOT NULL,
    name VARCHAR(100) NULL,
    address VARCHAR(255) NULL,
    phone_number VARCHAR(30) NULL,
    latitude DECIMAL(10, 7) NULL,
    longitude DECIMAL(10, 7) NULL,
    closed BOOLEAN NULL,
    admin_id BIGINT NULL,
    corrected_at DATETIME NOT NULL,

    PRIMARY KEY (bakery_id),
    CONSTRAINT fk_bakery_correction_bakery
        FOREIGN KEY (bakery_id) REFERENCES bakery (id) ON DELETE CASCADE,
    CONSTRAINT fk_bakery_correction_admin
        FOREIGN KEY (admin_id) REFERENCES users (id) ON DELETE SET NULL
);

-- 관리자가 다른 빵집에 합친 관리번호. 다음에 받을 때 새 빵집으로 다시 생기지 않게 한다.
CREATE TABLE bakery_alias (
    public_data_id VARCHAR(50) NOT NULL,
    bakery_id BIGINT NOT NULL,

    PRIMARY KEY (public_data_id),
    CONSTRAINT fk_bakery_alias_bakery
        FOREIGN KEY (bakery_id) REFERENCES bakery (id) ON DELETE CASCADE
);

-- 비슷해 보이지만 서로 다른 가게라고 관리자가 확인한 두 곳. 번호가 작은 쪽이 first_id다.
CREATE TABLE bakery_distinct (
    first_id BIGINT NOT NULL,
    second_id BIGINT NOT NULL,

    PRIMARY KEY (first_id, second_id),
    CONSTRAINT fk_bakery_distinct_first
        FOREIGN KEY (first_id) REFERENCES bakery (id) ON DELETE CASCADE,
    CONSTRAINT fk_bakery_distinct_second
        FOREIGN KEY (second_id) REFERENCES bakery (id) ON DELETE CASCADE
);
