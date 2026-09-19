package com.crumbly.backend.auth.dto;

import com.crumbly.backend.user.entity.User;

public record SignUpResponse(
        Long userId,
        String email,
        String nickname
) {
    public static SignUpResponse from(User user){
        return new SignUpResponse(
                user.getId(),
                user.getEmail(),
                user.getNickname()
        );
    }
}
