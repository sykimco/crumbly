package com.crumbly.backend.user;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** 누구나 볼 수 있는 회원 정보. 이메일과 이름은 돌려주지 않는다. */
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final JdbcTemplate jdbc;

    public UserController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping("/{userId}")
    public UserResponse getUser(@PathVariable long userId) {
        return jdbc.query("select id, nickname from users where id = ?",
                (row, index) -> new UserResponse(row.getLong("id"), row.getString("nickname")), userId)
            .stream().findFirst()
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
    }

    public record UserResponse(long userId, String nickname) {
    }
}
