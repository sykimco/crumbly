package com.crumbly.backend.auth.controller;

import com.crumbly.backend.auth.dto.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.core.Authentication;

import com.crumbly.backend.auth.service.AuthService;

import org.springframework.security.web.csrf.CsrfToken;

import jakarta.validation.Valid;
import org.springframework.validation.annotation.Validated;

@RestController
@RequestMapping("/api/auth")
@Validated
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService){
        this.authService = authService;
    }

    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public SignUpResponse signUp(
            @Valid @RequestBody SignUpRequest request
    ){
        return authService.signUp(request);
    }

    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request,
            HttpServletRequest httpRequest,
            HttpServletResponse httpResponse
    ) {
        return authService.login(
                request,
                httpRequest,
                httpResponse
        );
    }

    @GetMapping("/me")
    public LoginResponse me(
        Authentication authentication
    ){
        return authService.getCurrentUser(
            authentication.getName()
        );
    }

    @GetMapping("/email-availability")
    public AvailabilityResponse checkEmailAvailability(
            @NotBlank(message = "이메일을 입력해주세요.")
            @Email(message = "올바른 이메일 형식이 아닙니다.")
            @RequestParam
            String email
    ){
        return authService.checkEmailAvailability(email);
    }

    @GetMapping("/nickname-availability")
    public AvailabilityResponse checkNicknameAvailability(
            @RequestParam
            @NotBlank(message = "닉네임을 입력해주세요.")
            @Size(
                    min=2,
                    max=10,
                    message = "닉네임은 2자 이상 10자 이하여야 합니다."
            )
            String nickname
    ){
        return authService.checkNicknameAvailability(nickname);
    }

    @GetMapping("/csrf")
    public CsrfToken csrf(CsrfToken csrfToken){
        return csrfToken;
    }
}
