package com.crumbly.backend.post;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PostCommentRepository extends JpaRepository<PostComment, Long> {

    /** 먼저 쓴 댓글부터 */
    List<PostComment> findByPostIdOrderById(long postId);

    Optional<PostComment> findByIdAndPostId(long commentId, long postId);
}
