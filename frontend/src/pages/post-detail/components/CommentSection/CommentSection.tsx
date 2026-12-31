import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router'
import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { useSession } from '../../../../features/auth/session'
import ReportMenu from '../../../../features/moderation/components/ReportMenu/ReportMenu'
import { addPostComment, deletePostComment, editPostComment, getPostComments, setPostCommentLiked } from '../../../../features/user/postApi'
import Button from '../../../../shared/components/Button/Button'
import CommentLikeButton from '../../../../shared/components/CommentLikeButton/CommentLikeButton'
import Composer from '../../../../shared/components/Composer/Composer'
import EditablePost from '../../../../shared/components/EditablePost/EditablePost'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import SortButtons from '../../../../shared/components/SortButtons/SortButtons'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { formatElapsed } from '../../../../shared/lib/date'
import styles from './CommentSection.module.css'

const MAX_LENGTH = 300

type CommentSort = 'RECENT' | 'LIKES'

/** 글의 댓글. 최신순 또는 좋아요순으로 보여준다. */
function CommentSection({ postId, authorId }: { postId: number; authorId: number }) {
  const { profile } = useSession()
  const requireLogin = useRequireLogin()
  const [sort, setSort] = useState<CommentSort>('RECENT')
  const { data: comments, failed, setData } = useAsync((signal) => getPostComments(postId, sort, signal), `${postId}/${sort}`)
  const [draft, setDraft] = useState('')
  const [saveFailed, setSaveFailed] = useState(false)
  const { hash } = useLocation()

  useEffect(() => {
    if (comments && hash.startsWith('#comment-')) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [comments, hash])

  if (!comments) return <PageStatus failed={failed} failedMessage="댓글을 불러오지 못했어요." />

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || !requireLogin('댓글을 쓰려면 로그인이 필요해요.')) return
    setSaveFailed(false)
    try {
      await addPostComment(postId, text)
      setData(await getPostComments(postId, sort))
      setDraft('')
    } catch {
      setSaveFailed(true)
    }
  }

  async function handleEdit(commentId: number, text: string) {
    const changed = await editPostComment(postId, commentId, text)
    setData((comments ?? []).map((comment) => (comment.commentId === commentId ? changed : comment)))
  }

  async function handleDelete(commentId: number) {
    await deletePostComment(postId, commentId)
    setData((comments ?? []).filter((comment) => comment.commentId !== commentId))
  }

  async function handleLike(commentId: number, liked: boolean) {
    if (!requireLogin('댓글에 좋아요를 누르려면 로그인이 필요해요.')) return
    setSaveFailed(false)
    try {
      const changed = await setPostCommentLiked(postId, commentId, liked)
      setData((comments ?? []).map((comment) => comment.commentId === commentId ? changed : comment)
        .sort(sort === 'LIKES' ? (a, b) => b.likeCount - a.likeCount || b.commentId - a.commentId : (a, b) => b.commentId - a.commentId))
    } catch {
      setSaveFailed(true)
    }
  }

  return (
    <section className={styles.section} aria-labelledby="comments-title">
      <div className={styles.top}>
        <h2 id="comments-title" className={styles.title}>댓글 <span className={styles.total}>{comments.length}</span></h2>
        <SortButtons options={[{ value: 'RECENT', label: '최신순' }, { value: 'LIKES', label: '좋아요순' }]} selected={sort} onSelect={setSort} />
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          aria-label="댓글 쓰기"
          placeholder="댓글을 남겨보세요"
          maxLength={MAX_LENGTH}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" disabled={!draft.trim()}>등록</Button>
      </form>
      {saveFailed && <p className="error-text" role="alert">처리하지 못했어요. 다시 시도해주세요.</p>}
      {comments.length === 0 && <p className="muted">첫 댓글을 남겨보세요.</p>}
      <ul className={styles.list}>
        {comments.map(({ commentId, author, writtenAt, edited, hidden, text, likeCount, liked }) => (
          <EditablePost
            key={commentId}
            id={`comment-${commentId}`}
            compact
            author={author}
            when={formatElapsed(writtenAt)}
            edited={edited}
            hidden={hidden}
            text={text}
            badge={author.userId === authorId && <span className={styles.writer}>글쓴이</span>}
            actions={<CommentLikeButton liked={liked} count={likeCount} onClick={() => void handleLike(commentId, !liked)} />}
            mine={author.userId === profile?.id}
            othersMenu={(
              <ReportMenu
                label={`${author.nickname} 님의 댓글 메뉴`}
                target={{ type: 'POST_COMMENT', id: commentId, subject: { author: author.nickname, text } }}
              />
            )}
            deleteTitle="댓글을 삭제할까요?"
            deleteMessage="삭제한 댓글은 되돌릴 수 없어요."
            onDelete={() => handleDelete(commentId)}
            renderEditor={(close) => (
              <Composer
                compact
                label="댓글 수정"
                initialText={text}
                submitLabel="저장"
                onCancel={close}
                onSubmit={async (next) => {
                  await handleEdit(commentId, next)
                  close()
                  return true
                }}
              />
            )}
          />
        ))}
      </ul>
    </section>
  )
}

export default CommentSection
