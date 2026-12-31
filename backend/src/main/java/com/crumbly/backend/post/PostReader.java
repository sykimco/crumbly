package com.crumbly.backend.post;

import com.crumbly.backend.content.RichContent;
import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.post.PostRepository.PostCount;
import com.crumbly.backend.post.PostResponse.AttachedCourse;
import com.crumbly.backend.post.PostResponse.Stop;
import com.crumbly.backend.user.UserService;
import org.springframework.data.domain.Limit;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

/** 글을 조회한다. viewerId는 보고 있는 회원이고, 로그인하지 않았으면 null이다. */
@Service
@Transactional(readOnly = true)
public class PostReader {

    /** 목록에 한 번에 주는 글 수 */
    private static final int PAGE_SIZE = 100;

    private final PostRepository posts;
    private final CourseRepository courses;
    private final UserService users;

    public PostReader(PostRepository posts, CourseRepository courses, UserService users) {
        this.posts = posts;
        this.courses = courses;
        this.users = users;
    }

    public List<PostResponse> getRecent(Long viewerId) {
        return toResponses(posts.findByHiddenAtIsNullOrderByIdDesc(Limit.of(PAGE_SIZE)), viewerId, false);
    }

    public List<PostResponse> getFollowing(long viewerId) {
        return toResponses(posts.findByFollowings(viewerId, PAGE_SIZE), viewerId, false);
    }

    public List<PostResponse> getPostsOf(long userId, Long viewerId) {
        if (users.findAuthors(List.of(userId)).isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다.");
        }
        return toResponses(posts.findByUserIdOrderByIdDesc(userId).stream().filter(post -> post.isVisibleTo(viewerId)).toList(),
            viewerId, false);
    }

    public PostResponse getPost(long postId, Long viewerId) {
        return posts.findById(postId).filter(post -> post.isVisibleTo(viewerId))
            .map(post -> toResponses(List.of(post), viewerId, true).get(0))
            .orElseThrow(PostService::notFound);
    }

    /** 글마다 따로 묻지 않도록 필요한 값을 한 번에 모아서 붙인다. */
    private List<PostResponse> toResponses(List<Post> found, Long viewerId, boolean withContent) {
        if (found.isEmpty()) return List.of();

        List<Long> postIds = found.stream().map(Post::getId).toList();
        var authors = users.findAuthors(found.stream().map(Post::getUserId).collect(Collectors.toSet()));
        Map<Long, AttachedCourse> attached = findCourses(found);
        Map<Long, Long> likes = toMap(posts.countLikes(postIds));
        Map<Long, Long> comments = toMap(posts.countComments(postIds));
        Set<Long> liked = viewerId == null ? Set.of() : new HashSet<>(posts.findLikedIds(viewerId, postIds));

        return found.stream().map(post -> new PostResponse(
            post.getId(), authors.get(post.getUserId()), PostService.toKoreaTime(post.getCreatedAt()),
            post.getEditedAt() != null, post.isHidden(), post.getTitle(), withContent ? post.getText() : RichContent.preview(post.getText()),
            withContent ? post.getContent() : null, post.getCoverImageId(),
            List.copyOf(post.getLinks()), attached.get(post.getCourseId()),
            liked.contains(post.getId()),
            likes.getOrDefault(post.getId(), 0L), comments.getOrDefault(post.getId(), 0L))).toList();
    }

    /** 글을 쓴 뒤 비공개로 바꾸거나 관리자가 숨긴 코스는 보여주지 않는다. */
    private Map<Long, AttachedCourse> findCourses(List<Post> found) {
        var courseIds = found.stream().map(Post::getCourseId).filter(Objects::nonNull).collect(Collectors.toSet());
        var result = new HashMap<Long, AttachedCourse>();
        if (courseIds.isEmpty()) return result;
        courses.findAllWithStops(courseIds).stream().filter(Course::isOpen)
            .forEach(course -> result.put(course.getId(), toAttached(course)));
        return result;
    }

    private static AttachedCourse toAttached(Course course) {
        return new AttachedCourse(
            course.getId(), course.getTitle(), course.getTransport(), course.getEstimatedMinutes(), course.getCoverImageId(),
            course.getStops().stream().map(stop -> new Stop(stop.getBakery().getId(), stop.getBakery().getName())).toList());
    }

    private static Map<Long, Long> toMap(List<PostCount> counts) {
        return counts.stream().collect(Collectors.toMap(PostCount::getId, PostCount::getTotal));
    }
}
