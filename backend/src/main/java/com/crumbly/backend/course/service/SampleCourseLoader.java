package com.crumbly.backend.course.service;

import com.crumbly.backend.course.dto.PlanRequest;
import com.crumbly.backend.course.dto.StopRequest;
import com.crumbly.backend.course.dto.VisitRequest;
import com.crumbly.backend.course.dto.VisitRequest.StopRecord;
import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.user.ProfileRequest;
import com.crumbly.backend.user.UserService;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Arrays;
import java.util.List;

/**
 * 개발할 때 볼 예시 사용자와 공개 코스. 한 번만 넣는다.
 * crumbly.sample-data=true일 때만 동작하므로 배포할 때는 켜지 않는다.
 */
@Component
@ConditionalOnProperty("crumbly.sample-data")
public class SampleCourseLoader implements ApplicationRunner {

    private static final long FIRST_USER_ID = 9001;
    private static final List<ProfileRequest> USERS = List.of(
        new ProfileRequest("민지", "pastry", "빵집은 문 열 때 가는 편이에요", List.of("pastry", "morning"), List.of("겉바속촉", "바삭한")),
        new ProfileRequest("도윤", "campagne", "소금빵 한 우물만 팝니다", List.of("morning"), List.of("짭짤고소")),
        new ProfileRequest("하린", "cake", "예쁜 빵이 맛도 좋아요", List.of("cake", "cookie"), List.of("달콤한", "상큼한")),
        new ProfileRequest("서준", "snack", "대전역에서 시작하는 빵지순례", List.of("snack", "pastry"), List.of("짭짤고소")),
        new ProfileRequest("지우", "cookie", "", List.of("morning"), List.of()),
        new ProfileRequest("은서", "snack", "아이와 천천히 다녀요", List.of("campagne"), List.of("담백한")));

    /** V7이 넣은 예시 빵집 */
    private static final String CRUMBLE = "크럼블 베이커리";
    private static final String SOSO = "소소한 빵집";
    private static final String PPANGGEUT = "빵긋 베이커리";
    private static final String TODAY = "오늘의 빵";

    private final JdbcTemplate jdbc;
    private final CourseService courses;
    private final UserService users;

    public SampleCourseLoader(JdbcTemplate jdbc, CourseService courses, UserService users) {
        this.jdbc = jdbc;
        this.courses = courses;
        this.users = users;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments arguments) {
        boolean firstRun = count("select count(*) from users where id = ?") == 0;
        for (int index = 0; firstRun && index < USERS.size(); index++) {
            jdbc.update("insert into users (id, name, nickname) values (?, '예시 사용자', ?)",
                FIRST_USER_ID + index, USERS.get(index).nickname());
        }
        // 프로필이 생기기 전에 넣은 예시 사용자도 한 번 채운다.
        if (count("select count(*) from users where id = ? and introduction is null") > 0) {
            for (int index = 0; index < USERS.size(); index++) users.updateProfile(FIRST_USER_ID + index, USERS.get(index));
        }
        if (firstRun) addCourses();
    }

    private int count(String sql) {
        Integer found = jdbc.queryForObject(sql, Integer.class, FIRST_USER_ID);
        return found == null ? 0 : found;
    }

    private void addCourses() {
        long walk = add(0, "원도심 걸어서 두 곳", Transport.WALK, "2026-12-20", List.of("원도심", "오전출발"),
            stop(CRUMBLE, "10:00", 25, "문 여는 시간에 맞춰 갔는데도 줄이 있었어요. 소금빵은 갓 나온 걸로 받았어요."),
            stop(TODAY, "10:50", 0, "앉을 자리가 있어서 여기서 쉬었어요. 크루아상은 데워달라고 하세요."));
        jdbc.update("update course set cover_image_url = '/samples/course-photo.jpg' where id = ?", walk);
        popular(walk, 128, 4);
        popular(add(1, "둔산에서 유성까지 소금빵 찾기", Transport.TRANSIT, "2026-12-14", List.of("비교"),
            stop(SOSO, "11:00", 15, "소금빵은 한 사람에 세 개까지만 팔아요."),
            stop(PPANGGEUT, "12:10", 0, "")), 96, 2);
        popular(add(2, "대전 한 바퀴 네 곳", Transport.CAR, "2026-12-07", List.of("당일치기", "주차편한"),
            stop(CRUMBLE, "09:30", 5, ""), stop(TODAY, "10:20", 0, ""),
            stop(SOSO, "11:30", 20, "점심 지나니 줄이 짧아졌어요."),
            stop(PPANGGEUT, "13:00", 0, "주차할 자리가 넉넉해요.")), 73, 1);
        popular(add(3, "대전역 도착하고 반나절", Transport.TRANSIT, "2026-11-30", List.of("기차여행"),
            stop(TODAY, "08:10", 0, "아침 여덟 시에 가면 거의 다 나와 있어요."), stop(CRUMBLE, "09:20", 10, "")), 214, 5);
        popular(add(4, "소금빵만 비교하기", Transport.TRANSIT, "2026-11-23", List.of("비교", "짧은코스"),
            stop(CRUMBLE, "10:20", 5, "문 열자마자 가면 식빵까지 고를 수 있어요."), stop(SOSO, "11:40", 10, "")), 88, 2);
        popular(add(5, "아이랑 천천히 두 곳", Transport.CAR, "2026-11-16", List.of("아이와함께"),
            stop(PPANGGEUT, "10:30", 0, "유아차가 들어갈 만큼 통로가 넓어요."), stop(SOSO, null, null, "")), 105, 3);
    }

    private long add(int author, String title, Transport transport, String visitedOn, List<String> tags, StopRecord... stops) {
        long userId = FIRST_USER_ID + author;
        var plan = Arrays.stream(stops).map(stop -> new StopRequest(stop.bakeryId(), null)).toList();
        long courseId = courses.create(userId, new PlanRequest(title, "", transport, tags, plan, null));
        courses.recordVisit(userId, courseId, new VisitRequest(LocalDate.parse(visitedOn), List.of(stops), true, true));
        return courseId;
    }

    private void popular(long courseId, int views, int likes) {
        jdbc.update("update course set view_count = ? where id = ?", views, courseId);
        for (int index = 0; index < likes; index++) courses.setLiked(FIRST_USER_ID + index, courseId, true);
    }

    private StopRecord stop(String bakeryName, String arrivedAt, Integer waitMinutes, String tip) {
        Long bakeryId = jdbc.queryForObject(
            "select min(id) from bakery where name = ? and public_data_id is null", Long.class, bakeryName);
        return new StopRecord(bakeryId, arrivedAt == null ? null : LocalTime.parse(arrivedAt), waitMinutes, tip);
    }
}
