import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { useSession } from '../../../../features/auth/session'
import { addComment, deleteComment, editComment, getComments, setCommentLiked, type CommentSort } from '../../../../features/course/commentApi'
import Composer from '../../../../shared/components/Composer/Composer'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import SortButtons from '../../../../shared/components/SortButtons/SortButtons'
import { useAsync } from '../../../../shared/hooks/useAsync'
import CommentItem from '../CommentItem/CommentItem'
import styles from './CommentSection.module.css'

interface CommentSectionProps {
  courseId: number
  courseAuthorId: number
}

function CommentSection({ courseId, courseAuthorId }: CommentSectionProps) {
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const [sort, setSort] = useState<CommentSort>('RECENT')
  const [actionFailed, setActionFailed] = useState(false)
  const { data: comments, failed, setData } = useAsync((signal) => getComments(courseId, sort, signal), `${courseId}/${sort}`)
  const { hash } = useLocation()

  useEffect(() => {
    if (comments && hash.startsWith('#comment-')) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [comments, hash])

  async function handleAdd(text: string) {
    if (!requireLogin('댓글을 남기려면 로그인이 필요해요.')) return false
    await addComment(courseId, text)
    // 쓰는 동안 다른 사람이 남긴 댓글도 함께 보이도록 다시 불러온다.
    setData(await getComments(courseId, sort))
    return true
  }

  async function handleEdit(commentId: number, text: string) {
    const edited = await editComment(courseId, commentId, text)
    setData((comments ?? []).map((comment) => (comment.commentId === commentId ? edited : comment)))
  }

  async function handleDelete(commentId: number) {
    await deleteComment(courseId, commentId)
    setData((comments ?? []).filter((comment) => comment.commentId !== commentId))
  }

  async function handleLike(commentId: number, liked: boolean) {
    if (!requireLogin('댓글에 좋아요를 누르려면 로그인이 필요해요.')) return
    setActionFailed(false)
    try {
      const changed = await setCommentLiked(courseId, commentId, liked)
      setData((comments ?? []).map((comment) => comment.commentId === commentId ? changed : comment)
        .sort(sort === 'LIKES' ? (a, b) => b.likeCount - a.likeCount || b.commentId - a.commentId : (a, b) => b.commentId - a.commentId))
    } catch {
      setActionFailed(true)
    }
  }

  return (
    <section className={styles.section} aria-labelledby="comments-title">
      <SectionTitle
        id="comments-title"
        lined
        count={comments?.length}
        action={<SortButtons options={[{ value: 'RECENT', label: '최신순' }, { value: 'LIKES', label: '좋아요순' }]} selected={sort} onSelect={setSort} />}
      >
        댓글
      </SectionTitle>
      <Composer label="댓글 쓰기" placeholder="궁금한 점이나 다녀온 소식을 남겨보세요." onSubmit={handleAdd} />
      {failed && <p className="error-text" role="alert">댓글을 불러오지 못했어요.</p>}
      {actionFailed && <p className="error-text" role="alert">좋아요를 처리하지 못했어요.</p>}
      <ul>
        {comments?.map((comment) => (
          <CommentItem
            key={comment.commentId}
            comment={comment}
            mine={comment.author.userId === profile?.id}
            byCourseAuthor={comment.author.userId === courseAuthorId}
            onEdit={(text) => handleEdit(comment.commentId, text)}
            onDelete={() => handleDelete(comment.commentId)}
            onLike={() => handleLike(comment.commentId, !comment.liked)}
          />
        ))}
      </ul>
    </section>
  )
}

export default CommentSection
