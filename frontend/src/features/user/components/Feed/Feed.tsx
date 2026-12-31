import plusIcon from '../../../../assets/icons/plus.svg'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import Icon from '../../../../shared/components/Icon/Icon'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import type { Author } from '../../../../shared/types/author'
import { getPostsOf } from '../../postApi'
import { usePosts } from '../../usePosts'
import PostGrid from '../PostGrid/PostGrid'
import styles from './Feed.module.css'

interface FeedProps {
  author: Author
  /** 내 피드면 글을 쓸 수 있다. 고치고 지우는 것은 글 상세에서 한다. */
  mine: boolean
  /** 로그인했는지 확인하고, 아니면 로그인 창을 띄운다. */
  requireLogin: (reason: string) => boolean
}

/** 한 사람이 쓴 글 */
function Feed({ author, mine, requireLogin }: FeedProps) {
  const { posts, failed, likeFailed, like } = usePosts((signal) => getPostsOf(author.userId, signal), String(author.userId))

  if (!posts) return <PageStatus failed={failed} failedMessage="피드를 불러오지 못했어요." />

  const writeButton = mine && <ButtonLink to="/community/write"><Icon src={plusIcon} size={18} />글쓰기</ButtonLink>

  return (
    <div className={styles.feed}>
      <SectionTitle count={posts.length} action={posts.length > 0 && writeButton}>게시글</SectionTitle>
      {posts.length === 0 && (
        <EmptyState look="plain" message={mine ? '아직 작성한 글이 없어요' : `${author.nickname} 님이 쓴 글이 아직 없어요.`} action={writeButton} />
      )}
      {likeFailed && <p className="error-text" role="alert">좋아요를 저장하지 못했어요. 다시 눌러주세요.</p>}
      <PostGrid
        posts={posts}
        onLike={(post, liked) => { if (requireLogin('좋아요를 누르려면 로그인이 필요해요.')) void like(post, liked) }}
      />
    </div>
  )
}

export default Feed
