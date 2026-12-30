ALTER TABLE users
    MODIFY email VARCHAR(255) NULL,
    MODIFY password_hash VARCHAR(255) NULL;

CREATE TABLE user_social_account (
    provider VARCHAR(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    provider_user_id VARCHAR(255) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    user_id BIGINT NOT NULL,

    PRIMARY KEY (provider, provider_user_id),
    CONSTRAINT uk_social_account_user_provider UNIQUE (user_id, provider),
    CONSTRAINT fk_social_account_user
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);
