-- 회원이 보낸 신고. 다섯 종류의 글을 함께 담으므로 대상에는 외래키를 걸 수 없고, 신고할 때 서버가 확인한다.
CREATE TABLE report (
    id BIGINT NOT NULL AUTO_INCREMENT,
    reporter_id BIGINT NOT NULL,
    target_type VARCHAR(20) NOT NULL,
    target_id BIGINT NOT NULL,
    reason VARCHAR(20) NOT NULL,
    detail VARCHAR(300) NULL,
    -- RECEIVED(접수), CHECKING(확인 중), DISMISSED(문제 없음), HIDDEN(숨김)
    status VARCHAR(20) NOT NULL,
    created_at DATETIME NOT NULL,
    handled_at DATETIME NULL,

    PRIMARY KEY (id),
    -- 같은 글을 한 사람이 한 번만 신고한다.
    CONSTRAINT uk_report_reporter_target UNIQUE (reporter_id, target_type, target_id),
    KEY ix_report_target (target_type, target_id),
    KEY ix_report_status (status, id),
    CONSTRAINT fk_report_reporter
        FOREIGN KEY (reporter_id) REFERENCES users (id) ON DELETE CASCADE
);
