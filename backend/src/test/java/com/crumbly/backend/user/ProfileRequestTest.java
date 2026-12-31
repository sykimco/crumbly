package com.crumbly.backend.user;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class ProfileRequestTest {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @ParameterizedTest
    @ValueSource(strings = {"수연", "빵 좋아", "열글자를꽉채운닉네임"})
    void 두_글자부터_열_글자까지_쓸_수_있다(String nickname) {
        assertThat(accepts(nickname, "soft_bread", List.of("담백한"))).isTrue();
    }

    @ParameterizedTest
    @ValueSource(strings = {"", "빵", " 수연", "수연 ", "수\n연", "열한글자를꽉채운닉네임"})
    void 너무_짧거나_길거나_빈칸으로_시작하는_닉네임은_거절한다(String nickname) {
        assertThat(accepts(nickname, "soft_bread", List.of())).isFalse();
    }

    @Test
    void 없는_빵_그림과_빈칸이_든_태그는_거절한다() {
        assertThat(accepts("수연", "pizza", List.of())).isFalse();
        assertThat(accepts("수연", "cakes_desserts", List.of("겉 바"))).isFalse();
        assertThat(accepts("수연", "cakes_desserts", List.of("a", "b", "c", "d", "e", "f"))).isFalse();
    }

    private boolean accepts(String nickname, String avatar, List<String> traits) {
        return validator.validate(new ProfileRequest(nickname, avatar, "", List.of(), traits)).isEmpty();
    }
}
