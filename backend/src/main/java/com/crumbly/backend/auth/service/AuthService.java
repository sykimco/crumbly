package com.crumbly.backend.auth.service;

import java.util.Locale;

import com.crumbly.backend.auth.dto.AvailabilityResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.crumbly.backend.auth.dto.SignUpRequest;
import com.crumbly.backend.auth.dto.SignUpResponse;
import com.crumbly.backend.user.entity.User;
import com.crumbly.backend.user.repository.UserRepository;

@Service
@Transactional(readOnly = true)
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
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
