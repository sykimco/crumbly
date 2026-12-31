import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { useSession } from '../../features/auth/session'
import { getUser, setFollowing } from '../../features/user/api'
import { deletePost, getPost, setPostLiked } from '../../features/user/postApi'
import BackLink from '../../shared/components/BackLink/BackLink'
import ConfirmDialog from '../../shared/components/ConfirmDialog/ConfirmDialog'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import CommentSection from './components/CommentSection/CommentSection'
import PostContent from './components/PostContent/PostContent'
import styles from './PostDetailPage.module.css'

async function loadPage(postId: number, signal: AbortSignal) {
  const post = await getPost(postId, signal)
  const { isFollowing } = await getUser(post.author.userId)
  return { post, isFollowing }
}

/** 왼쪽에서 글을 읽고 오른쪽에서 댓글을 나눈다. */
function PostDetailPage() {
  const { postId = '' } = useParams()
  const navigate = useNavigate()
  const { profile } = useSession()
  const requireLogin = useRequireLogin()
  const { data, failed, setData } = useAsync((signal) => loadPage(Number(postId), signal), `${profile?.id}/${postId}`)
  const [likeFailed, setLikeFailed] = useState(false)
  const [deleting, setDeleting] = useState(false)

  if (!data) return <PageStatus failed={failed} failedMessage="글을 찾을 수 없어요." />

  const { post, isFollowing } = data

  async function handleLike(liked: boolean) {
    if (!requireLogin('좋아요를 누르려면 로그인이 필요해요.')) return
    setLikeFailed(false)
    try {
      setData({ post: await setPostLiked(post, liked), isFollowing })
    } catch {
      setLikeFailed(true)
    }
  }

  async function handleFollow(following: boolean) {
    if (!requireLogin('팔로우하려면 로그인이 필요해요.')) return
    const author = await setFollowing(post.author.userId, following)
    setData({ post, isFollowing: author.isFollowing })
  }

  return (
    <div className={`container-inline wide ${styles.page}`}>
      <BackLink to="/community">커뮤니티</BackLink>
      <div className={styles.columns}>
        <PostContent
          post={post}
          mine={profile?.id === post.author.userId}
          isFollowing={isFollowing}
          likeFailed={likeFailed}
          onLike={handleLike}
          onFollow={handleFollow}
          onEdit={() => navigate(`/user/${post.author.userId}/feed/${post.postId}/edit`)}
          onDelete={() => setDeleting(true)}
        />
        <CommentSection postId={post.postId} authorId={post.author.userId} />
      </div>

      {deleting && (
        <ConfirmDialog
          title="글을 삭제할까요?"
          message="삭제한 글은 되돌릴 수 없어요."
          confirmLabel="삭제"
          onConfirm={async () => { await deletePost(post.postId); navigate('/community', { replace: true }) }}
          onClose={() => setDeleting(false)}
        />
      )}
    </div>
  )
}

export default PostDetailPage
