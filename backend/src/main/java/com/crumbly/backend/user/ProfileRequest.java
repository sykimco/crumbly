package com.crumbly.backend.user;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

/** 프로필을 고칠 때 받는 내용. 보낸 값으로 모두 바꾼다. */
public record ProfileRequest(
    /** 앞뒤에 빈칸이 없는 한 줄 */
    @NotNull @Size(min = 2, max = 10) @Pattern(regexp = "\\S.*\\S") String nickname,
    @NotNull @Pattern(regexp = BREAD) String avatar,
    @NotNull @Size(max = 100) String introduction,
    @NotNull @Size(max = 3) List<@NotNull @Pattern(regexp = BREAD) String> favoriteBreads,
    @NotNull @Size(max = 5) List<@NotNull @Pattern(regexp = "[^#\\s,]{1,10}") String> traits
) {
    private static final String BREAD = "morning|campagne|pastry|snack|cookie|cake";
}
