import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { addComment, getComments } from '../../../../features/course/api'
import Composer from '../../../../shared/components/Composer/Composer'
import PostItem from '../../../../shared/components/PostItem/PostItem'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import Tag from '../../../../shared/components/Tag/Tag'
import { useAsync } from '../../../../shared/hooks/useAsync'
import styles from './CommentSection.module.css'

interface CommentSectionProps {
  courseId: number
  courseAuthorId: number
}

function CommentSection({ courseId, courseAuthorId }: CommentSectionProps) {
  const requireLogin = useRequireLogin()
  const { data: comments, failed, setData } = useAsync(() => getComments(courseId), String(courseId))

  async function handleSubmit(text: string) {
    if (!requireLogin('댓글을 남기려면 로그인이 필요해요.')) return false
    const comment = await addComment(courseId, text)
    setData([...(comments ?? []), comment])
    return true
  }

  return (
    <section className={styles.section} aria-labelledby="comments-title">
      <SectionTitle id="comments-title" lined count={comments?.length}>댓글</SectionTitle>
      <Composer label="댓글 쓰기" placeholder="궁금한 점이나 다녀온 소식을 남겨보세요." onSubmit={handleSubmit} />
      {failed && <p className="error-text" role="alert">댓글을 불러오지 못했어요.</p>}
      <ul>
        {comments?.map(({ commentId, author, writtenOn, text }) => (
          <PostItem
            key={commentId}
            author={author}
            writtenOn={writtenOn}
            text={text}
            badge={author.userId === courseAuthorId && <Tag>작성자</Tag>}
          />
        ))}
      </ul>
    </section>
  )
}

export default CommentSection
