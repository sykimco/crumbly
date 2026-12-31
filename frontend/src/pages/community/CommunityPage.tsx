import { useState } from 'react'
import { useNavigate } from 'react-router'
import plusIcon from '../../assets/icons/plus.svg'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { useSession } from '../../features/auth/session'
import PostGrid from '../../features/user/components/PostGrid/PostGrid'
import { getPosts } from '../../features/user/postApi'
import type { Post, PostScope } from '../../features/user/types'
import { usePosts } from '../../features/user/usePosts'
import Button from '../../shared/components/Button/Button'
import ChipGroup from '../../shared/components/ChipGroup/ChipGroup'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import FloatingAction from '../../shared/components/FloatingAction/FloatingAction'
import Icon from '../../shared/components/Icon/Icon'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SortButtons from '../../shared/components/SortButtons/SortButtons'
import styles from './CommunityPage.module.css'

type Sort = 'recent' | 'popular'

const SCOPES: { value: PostScope; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'following', label: '팔로잉' },
]

const SORTS: { value: Sort; label: string }[] = [
  { value: 'recent', label: '최신순' },
  { value: 'popular', label: '인기순' },
]

/** 모두의 글이 모이는 화면 */
function CommunityPage() {
  const { profile } = useSession()
  const requireLogin = useRequireLogin()
  const navigate = useNavigate()
  const [scope, setScope] = useState<PostScope>('all')
  const [sort, setSort] = useState<Sort>('recent')
  const { posts, failed, likeFailed, like } = usePosts((signal) => getPosts(scope, signal), `${profile?.id}/${scope}`)
  const visible = sort === 'popular' ? posts?.toSorted((a, b) => b.likeCount - a.likeCount) : posts

  function handleScope(next: PostScope) {
    if (next === 'all' || requireLogin('팔로우한 사람의 글을 보려면 로그인이 필요해요.')) setScope(next)
  }

  function handleWrite() {
    if (requireLogin('글을 쓰려면 로그인이 필요해요.')) navigate('/community/write')
  }

  function handleLike(post: Post, liked: boolean) {
    if (requireLogin('좋아요를 누르려면 로그인이 필요해요.')) void like(post, liked)
  }

  return (
    <div className={`container-inline wide ${styles.content}`}>
      <h1 className="sr-only">커뮤니티</h1>
      <div className={styles.toolbar}>
        <ChipGroup label="볼 글" options={SCOPES} selected={scope} onSelect={handleScope} />
        <div className={styles.tools}>
          <SortButtons options={SORTS} selected={sort} onSelect={setSort} />
          <FloatingAction followScroll>
            <Button onClick={handleWrite}><Icon src={plusIcon} size={18} />글쓰기</Button>
          </FloatingAction>
        </div>
      </div>

      {!visible && <PageStatus failed={failed} failedMessage="글을 불러오지 못했어요." />}
      {visible?.length === 0 && (
        <EmptyState look="plain" message={scope === 'following' ? '팔로우한 사람의 글이 아직 없어요' : '아직 올라온 글이 없어요'} />
      )}
      {likeFailed && <p className="error-text" role="alert">좋아요를 저장하지 못했어요. 다시 눌러주세요.</p>}
      {visible && <PostGrid posts={visible} onLike={handleLike} />}
    </div>
  )
}

export default CommunityPage
