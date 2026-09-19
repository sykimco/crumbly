package com.crumbly.backend.auth.service;

import java.util.Locale;

import com.crumbly.backend.auth.dto.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.authentication.BadCredentialsException;
import com.crumbly.backend.auth.dto.LoginRequest;
import com.crumbly.backend.auth.dto.LoginResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.crumbly.backend.user.entity.User;
import com.crumbly.backend.user.repository.UserRepository;

@Service
@Transactional(readOnly = true)
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            SecurityContextRepository securityContextRepository
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.securityContextRepository = securityContextRepository;

    }

    @Transactional
    public SignUpResponse signUp(SignUpRequest request){
        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        String nickname = request.nickname().trim();
        String name = request.name().trim();

        if(!request.password().equals(request.passwordConfirm())){
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "비밀번호가 일치하지않습니다."
            );
        }

        if(userRepository.existsByEmail(email)){
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "이미 사용 중인 이메일입니다."
            );
        }

        if(userRepository.existsByNickname(nickname)){
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "이미 사용중인 닉네임입니다."
            );
        }

        String passwordHash = passwordEncoder.encode(request.password());

        boolean signupAgreed = request.requiredAgreement();
        boolean notificationEnabled = request.marketingAgreement();

        User user = new User(
                email,
                passwordHash,
                name,
                nickname,
                signupAgreed,
                notificationEnabled,// courseNotificationEnabled
                notificationEnabled  // bakeryNotificationEnabled
        );

        User savedUser = userRepository.save(user);

        return SignUpResponse.from(savedUser);
    }

    @Transactional(readOnly = true)
    public LoginResponse login(
            LoginRequest request,
            HttpServletRequest httpRequest,
            HttpServletResponse httpResponse
    ) {
        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        try {
            Authentication authentication =
                    authenticationManager.authenticate(
                            new UsernamePasswordAuthenticationToken(
                                    email,
                                    request.password()
                            )
                    );

            SecurityContext context =
                    SecurityContextHolder.createEmptyContext();

            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);

            securityContextRepository.saveContext(
                    context,
                    httpRequest,
                    httpResponse
            );
        } catch (AuthenticationException exception) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "이메일 또는 비밀번호가 올바르지 않습니다."
            );
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "이메일 또는 비밀번호가 올바르지 않습니다."
                        )
                );

        return LoginResponse.from(user);
    }

    public LoginResponse getCurrentUser(String email){
        User user = userRepository.findByEmail(email)
        .orElseThrow(()->
                new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "로그인 정보가 유효하지 않습니다."
                )
        );

        return LoginResponse.from(user);
    }

    public AvailabilityResponse checkEmailAvailability(
            String requestedEmail
    ){
        String email = requestedEmail
                .trim()
                .toLowerCase(Locale.ROOT);

        return new AvailabilityResponse(
                !userRepository.existsByEmail(email)
        );
    }

    public AvailabilityResponse checkNicknameAvailability(
            String requestedNickname
    ){
        String nickname = requestedNickname.trim();

        return new AvailabilityResponse(
                !userRepository.existsByNickname(nickname)
        );
    }
}
