package com.crumbly.backend.user.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Access;
import jakarta.persistence.AccessType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name="users")
@Getter
@Access(AccessType.FIELD)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 255)
    private String email;

    @Column(name="password_hash",nullable = false,length = 255)
    private String passwordHash;

    @Column(nullable = false, length = 50)
    private String name;

    @Column(nullable = false,unique = true,length = 50)
    private String nickname;

    @Column(name ="profile_image_url", length = 500)
    private String profileImageUrl;

    @Column(length = 100)
    private String introduction;

    @Column(name="course_notification_enabled", nullable = false)
    private boolean courseNotificationEnabled;

    @Column(name="bakery_notification_enabled", nullable = false)
    private boolean bakeryNotificationEnabled;

    @Column(name="signup_agreed",nullable = false)
    private boolean signupAgreed;

    @Column(
            name="created_at",
            insertable = false,
            updatable = false
    )
    private LocalDateTime createdAt;

    @Column(
            name="updated_at",
            insertable = false,
            updatable = false
    )
    private  LocalDateTime updatedAt;

    public User(
            String email,
            String passwordHash,
            String name,
            String nickname,
            boolean signupAgreed,
            boolean courseNotificationEnabled,
            boolean bakeryNotificationEnabled
    ){
        this.email = email;
        this.passwordHash = passwordHash;
        this.name = name;
        this.nickname = nickname;
        this.signupAgreed = signupAgreed;
        this.courseNotificationEnabled = courseNotificationEnabled;
        this.bakeryNotificationEnabled = bakeryNotificationEnabled;

    }

    public void updateProfile(
            String nickname,
            String introduction,
            String profileImageUrl
    ) {
        this.nickname = nickname;
        this.introduction = introduction;
        this.profileImageUrl = profileImageUrl;
    }
}
