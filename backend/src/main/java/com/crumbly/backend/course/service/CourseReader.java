package com.crumbly.backend.course.service;

import com.crumbly.backend.content.RichContent;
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
import com.crumbly.backend.user.AuthorResponse;
import com.crumbly.backend.user.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalTime;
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

    private final CourseRepository courses;
    private final UserService users;

    public CourseReader(CourseRepository courses, UserService users) {
        this.courses = courses;
        this.users = users;
    }

    /** region과 transport가 null이면 거르지 않는다. */
    public List<CourseResponse> getPublicCourses(String region, Transport transport, Long viewerId) {
        return toResponses(courses.findPublic(region, transport), viewerId, false);
    }

    public List<CourseResponse> getMyCourses(long userId) {
        return toResponses(courses.findByOwner(userId), userId, false);
    }

    /** 비공개 코스는 있다는 사실도 알려주지 않도록 403이 아니라 404로 응답한다. */
    public CourseResponse getCourse(long courseId, Long viewerId) {
        return courses.findWithStops(courseId)
            .filter(course -> course.isPublic() || course.isOwnedBy(viewerId))
            .map(course -> toResponses(List.of(course), viewerId, true).get(0))
            .orElseThrow(CourseReader::notFound);
    }

    /** 내가 만든 코스만 찾는다. 남의 코스는 공개했어도 404로 응답한다. */
    public CourseResponse getMyCourse(long courseId, long userId) {
        return courses.findWithStops(courseId)
            .filter(course -> course.isOwnedBy(userId))
            .map(course -> toResponses(List.of(course), userId, true).get(0))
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
    private List<CourseResponse> toResponses(List<Course> found, Long viewerId, boolean withContent) {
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
            String introduction = Objects.requireNonNullElse(course.getIntroduction(), "");
            boolean showTips = course.isTipPublic() || course.isOwnedBy(viewerId);
            return new CourseResponse(
                course.getId(), course.getTitle(), withContent ? introduction : RichContent.preview(introduction), withContent ? course.getContent() : null,
                course.getTransport(), course.getEstimatedMinutes(),
                course.getTags().stream().map(CourseTag::getName).toList(),
                authors.get(course.getUserId()),
                course.getStops().stream().map(stop -> toStop(stop, showTips)).toList(),
                course.getCoverImageId(), course.getCreatedAt(), course.getVisitedOn(), course.isPublic(), course.isTipPublic(),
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
            bakery.getId(), bakery.getName(), bakery.getRegion(), bakery.getDistrict(), bakery.getLatitude(), bakery.getLongitude(),
            stop.getTransportToNext(), stop.getTravelMinutesToNext(),
            toText(stop.getArrivedAt()), stop.getWaitMinutes(),
            showTip && stop.getTip() != null ? stop.getTip() : "");
    }

    private static TipResponse toTip(CourseStop stop, Map<Long, AuthorResponse> authors) {
        var course = stop.getCourse();
        var bakery = stop.getBakery();
        return new TipResponse(
            course.isPublic() ? course.getId() : null, course.isPublic() ? course.getTitle() : null,
            bakery.getId(), bakery.getName(), bakery.getRegion(), bakery.getDistrict(), authors.get(course.getUserId()),
            course.getVisitedOn(), toText(stop.getArrivedAt()), stop.getWaitMinutes(), stop.getTip());
    }

    /** LocalTime은 초가 0이면 "09:30"으로 바뀐다. */
    private static String toText(LocalTime time) {
        return time == null ? null : time.withSecond(0).toString();
    }
}
