-- 리뷰를 쓴 사람이 기다린 시간(분). 적지 않았으면 NULL
ALTER TABLE review
    ADD COLUMN wait_minutes INT NULL,
    ADD CONSTRAINT chk_review_wait_minutes
        CHECK (wait_minutes BETWEEN 0 AND 600);
