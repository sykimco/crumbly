package com.crumbly.backend.post;

import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.Collection;
import java.util.List;

/** 목록은 모두 최근에 쓴 글부터 준다. */
public interface PostRepository extends JpaRepository<Post, Long> {

    List<Post> findByHiddenAtIsNullOrderByIdDesc(Limit limit);

    List<Post> findByUserIdOrderByIdDesc(long userId);

    /** 내가 팔로우하는 사람들의 글 */
    @Query(value = """
        select user_post.* from user_post
        join user_follow follow on follow.following_id = user_post.user_id
        where follow.follower_id = :userId and user_post.hidden_at is null
        order by user_post.id desc limit :size
        """, nativeQuery = true)
    List<Post> findByFollowings(long userId, int size);

    /** 두 번 눌러도 한 번만 저장한다. */
    @Modifying
    @Query(value = """
        insert into user_post_like (post_id, user_id) values (:postId, :userId)
        on duplicate key update post_id = post_id
        """, nativeQuery = true)
    void addLike(long postId, long userId);

    @Query(value = "select count(*) from user_post_like where post_id = :postId and user_id = :userId", nativeQuery = true)
    long countLike(long postId, long userId);

    @Modifying
    @Query(value = "delete from user_post_like where post_id = :postId and user_id = :userId", nativeQuery = true)
    void removeLike(long postId, long userId);

    @Query(value = "select post_id from user_post_like where user_id = :userId and post_id in (:postIds)", nativeQuery = true)
    List<Long> findLikedIds(long userId, Collection<Long> postIds);

    @Query(value = """
        select post_id as id, count(*) as total from user_post_like where post_id in (:postIds) group by post_id
        """, nativeQuery = true)
    List<PostCount> countLikes(Collection<Long> postIds);

    @Query("""
        select comment.postId as id, count(comment.id) as total from PostComment comment
        where comment.postId in :postIds and comment.hiddenAt is null group by comment.postId
        """)
    List<PostCount> countComments(Collection<Long> postIds);

    interface PostCount {
        Long getId();

        Long getTotal();
    }
}
