import { useNavigate, useParams } from 'react-router'
import { useSession } from '../../features/auth/session'
import { getMyCourses } from '../../features/course/api'
import { addPost, editPost, getPost } from '../../features/user/postApi'
import type { PostInput } from '../../features/user/types'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import PostEditor from './components/PostEditor/PostEditor'

async function loadPage(postId: string | undefined, signal: AbortSignal) {
  const [post, courses] = await Promise.all([postId ? getPost(Number(postId), signal) : undefined, getMyCourses()])
  return { post, courses: courses.filter((course) => course.isPublic) }
}

/** 새 글을 쓰거나(/community/write) 내 글을 고친다(/user/:userId/feed/:postId/edit). */
function PostWritePage() {
  const { postId } = useParams()
  const navigate = useNavigate()
  const { profile } = useSession()
  const { data, failed } = useAsync((signal) => loadPage(postId, signal), String(postId))

  if (!data) return <PageStatus failed={failed} failedMessage="글을 불러오지 못했어요." />

  const { post, courses } = data
  if (post && post.author.userId !== profile?.id) return <PageStatus failed failedMessage="내가 쓴 글만 고칠 수 있어요." />

  async function handleSubmit(input: PostInput) {
    const saved = await (post ? editPost(post.postId, input) : addPost(input))
    navigate(`/user/${saved.author.userId}/feed/${saved.postId}`, { replace: true })
  }

  return (
    <PostEditor
      key={String(postId)}
      initial={post}
      courses={courses}
      onSubmit={handleSubmit}
      onCancel={() => navigate(post ? `/user/${post.author.userId}/feed/${post.postId}` : '/community')}
    />
  )
}

export default PostWritePage
