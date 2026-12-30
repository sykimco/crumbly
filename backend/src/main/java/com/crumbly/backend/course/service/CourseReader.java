package com.crumbly.backend.course.service;

import com.crumbly.backend.course.dto.CourseCountsResponse;
import com.crumbly.backend.course.dto.CourseResponse;
import com.crumbly.backend.course.dto.CourseResponse.SourceResponse;
import com.crumbly.backend.course.dto.CourseResponse.StopResponse;
import com.crumbly.backend.course.dto.TipResponse;
import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.entity.CourseStop;
import com.crumbly.backend.course.entity.CourseTag;
import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.course.repository.CourseRepository.CourseCount;
import com.crumbly.backend.course.repository.CourseRepository.NamedCount;
import com.crumbly.backend.course.repository.CourseRepository.TransportCount;
import com.crumbly.backend.user.AuthorResponse;
import com.crumbly.backend.user.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalTime;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/** 코스를 조회한다. viewerId는 보고 있는 회원이고, 로그인하지 않았으면 null이다. */
@Service
@Transactional(readOnly = true)
public class CourseReader {

    private static final int POPULAR_SIZE = 10;

    private final CourseRepository courses;
    private final UserService users;

    public CourseReader(CourseRepository courses, UserService users) {
        this.courses = courses;
        this.users = users;
    }

    /** district와 transport가 null이면 거르지 않는다. */
    public List<CourseResponse> getPublicCourses(String district, Transport transport, Long viewerId) {
        return toResponses(courses.findPublic(district, transport), viewerId);
    }

    /** 좋아요를 많이 받은 코스를 순위대로 돌려준다. */
    public List<CourseResponse> getPopularCourses(Long viewerId) {
        List<Long> ranked = courses.findPopularIds(POPULAR_SIZE);
        if (ranked.isEmpty()) return List.of();
        // 빵집을 함께 불러오면 순위 순서가 사라지므로 다시 맞춘다.
        List<Course> found = courses.findAllWithStops(ranked).stream()
            .sorted(Comparator.comparingInt(course -> ranked.indexOf(course.getId()))).toList();
        return toResponses(found, viewerId);
    }

    public CourseCountsResponse getCounts() {
        Map<String, Long> districts = courses.countPublicByDistrict().stream()
            .collect(Collectors.toMap(NamedCount::getName, NamedCount::getTotal));
        Map<Transport, Long> transports = courses.countPublicByTransport().stream()
            .collect(Collectors.toMap(TransportCount::getTransport, TransportCount::getTotal));
        // 코스마다 대표 이동수단이 하나씩이라 더하면 전체 수가 된다. 동네는 겹쳐서 셀 수 있다.
        long total = transports.values().stream().mapToLong(Long::longValue).sum();
        return new CourseCountsResponse(total, districts, transports);
    }

    public List<CourseResponse> getMyCourses(long userId) {
        return toResponses(courses.findByOwner(userId), userId);
    }

    /** 비공개 코스는 있다는 사실도 알려주지 않도록 403이 아니라 404로 응답한다. */
    public CourseResponse getCourse(long courseId, Long viewerId) {
        return courses.findWithStops(courseId)
            .filter(course -> course.isPublic() || course.isOwnedBy(viewerId))
            .map(course -> toResponses(List.of(course), viewerId).get(0))
            .orElseThrow(CourseReader::notFound);
    }

    public List<TipResponse> getPublicTips(Long bakeryId) {
        List<CourseStop> stops = courses.findPublicTips().stream()
            .filter(stop -> bakeryId == null || bakeryId.equals(stop.getBakery().getId()))
            .toList();
        var authors = findAuthors(stops.stream().map(stop -> stop.getCourse().getUserId()));
        return stops.stream().map(stop -> toTip(stop, authors)).toList();
    }

    static ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "코스를 찾을 수 없습니다.");
    }

    /** 코스마다 따로 묻지 않도록 필요한 값을 한 번에 모아서 붙인다. */
    private List<CourseResponse> toResponses(List<Course> found, Long viewerId) {
        if (found.isEmpty()) return List.of();

        Map<Long, Course> sources = courses.findAllById(
                found.stream().map(Course::getSourceCourseId).filter(Objects::nonNull).distinct().toList())
            .stream().filter(Course::isPublic).collect(Collectors.toMap(Course::getId, Function.identity()));
        Map<Long, AuthorResponse> authors = findAuthors(
            Stream.concat(found.stream(), sources.values().stream()).map(Course::getUserId));
        List<Long> courseIds = found.stream().map(Course::getId).toList();
        Map<Long, Long> likes = toMap(courses.countLikes(courseIds));
        Map<Long, Long> takers = toMap(courses.countTakers(courseIds));
        Set<Long> liked = viewerId == null ? Set.of() : new HashSet<>(courses.findLikedCourseIds(viewerId));

        return found.stream().map(course -> {
            Course source = sources.get(course.getSourceCourseId());
            boolean showTips = course.isTipPublic() || course.isOwnedBy(viewerId);
            return new CourseResponse(
                course.getId(), course.getTitle(), Objects.requireNonNullElse(course.getIntroduction(), ""),
                course.getTransport(), course.getEstimatedMinutes(),
                course.getTags().stream().map(CourseTag::getName).toList(),
                authors.get(course.getUserId()),
                course.getStops().stream().map(stop -> toStop(stop, showTips)).toList(),
                course.getCoverImageUrl(), course.getVisitedOn(), course.isPublic(), course.isTipPublic(),
                course.getViewCount(), likes.getOrDefault(course.getId(), 0L), liked.contains(course.getId()),
                takers.getOrDefault(course.getId(), 0L),
                source == null ? null
                    : new SourceResponse(source.getId(), source.getTitle(), authors.get(source.getUserId()).nickname()));
        }).toList();
    }

    private Map<Long, AuthorResponse> findAuthors(Stream<Long> userIds) {
        return users.findAuthors(userIds.collect(Collectors.toSet()));
    }

    private static Map<Long, Long> toMap(List<CourseCount> counts) {
        return counts.stream().collect(Collectors.toMap(CourseCount::getId, CourseCount::getTotal));
    }

    private static StopResponse toStop(CourseStop stop, boolean showTip) {
        var bakery = stop.getBakery();
        return new StopResponse(
            bakery.getId(), bakery.getName(), bakery.getDistrict(), bakery.getLatitude(), bakery.getLongitude(),
            stop.getTransportToNext(), stop.getTravelMinutesToNext(),
            toText(stop.getArrivedAt()), stop.getWaitMinutes(),
            showTip && stop.getTip() != null ? stop.getTip() : "");
    }

    private static TipResponse toTip(CourseStop stop, Map<Long, AuthorResponse> authors) {
        var course = stop.getCourse();
        var bakery = stop.getBakery();
        return new TipResponse(
            course.isPublic() ? course.getId() : null, course.isPublic() ? course.getTitle() : null,
            bakery.getId(), bakery.getName(), bakery.getDistrict(), authors.get(course.getUserId()),
            course.getVisitedOn(), toText(stop.getArrivedAt()), stop.getWaitMinutes(), stop.getTip());
    }

    /** LocalTime은 초가 0이면 "09:30"으로 바뀐다. */
    private static String toText(LocalTime time) {
        return time == null ? null : time.withSecond(0).toString();
    }
}
