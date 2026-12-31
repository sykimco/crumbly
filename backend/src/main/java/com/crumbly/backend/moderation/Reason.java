package com.crumbly.backend.moderation;

/** 신고하거나 숨기는 이유. 화면의 이름은 프런트엔드의 features/moderation/reasons.ts와 함께 맞춘다. */
public enum Reason {
    ABUSE("욕설·비방"),
    SPAM("광고·도배"),
    PRIVACY("개인정보 노출"),
    OFF_TOPIC("빵과 관련 없는 내용"),
    OTHER("그 밖의 이유");

    final String label;

    Reason(String label) {
        this.label = label;
    }
}
