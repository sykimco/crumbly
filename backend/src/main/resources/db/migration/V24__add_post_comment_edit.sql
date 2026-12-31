-- 커뮤니티 댓글을 고친 시각. 고친 적이 없으면 비어 있다.
ALTER TABLE user_post_comment
    ADD COLUMN edited_at DATETIME NULL;
