import { useState, type FormEvent } from 'react'
import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { addComment, getComments } from '../../../../features/course/api'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import Button from '../../../../shared/components/Button/Button'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './CommentSection.module.css'

interface CommentSectionProps {
  courseId: number
  onAuthorClick: (userId: number) => void
}

function CommentSection({ courseId, onAuthorClick }: CommentSectionProps) {
  const requireLogin = useRequireLogin()
  const { data: comments, setData } = useAsync(() => getComments(courseId), String(courseId))
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || sending || !requireLogin('글을 남기려면 로그인이 필요해요.')) return

    setSending(true)
    const comment = await addComment(courseId, text)
    setData([...(comments ?? []), comment])
    setDraft('')
    setSending(false)
  }

  return (
    <section className={styles.section} aria-labelledby="comments-title">
      <h2 id="comments-title" className="section-title">질문과 새 소식</h2>

      {comments?.length === 0 && <p className={styles.empty}>아직 남긴 글이 없어요. 궁금한 점을 물어보세요.</p>}
      <ul className={styles.list}>
        {comments?.map(({ commentId, author, writtenOn, text }) => (
          <li key={commentId} className={styles.comment}>
            <BreadTile bread={author.avatar} size={48} breadSize={39} shape="circle" />
            <div className={styles.content}>
              <button type="button" className={styles.author} onClick={() => onAuthorClick(author.userId)}>
                {author.nickname}
              </button>
              <span className={styles.date}>{formatMonthDay(writtenOn)}</span>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          aria-label="질문이나 새 소식"
          placeholder="월요일에도 문 여나요?"
          maxLength={300}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" disabled={sending}>남기기</Button>
      </form>
    </section>
  )
}

export default CommentSection
