import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { BreadKind } from '../../lib/bread'
import Avatar from '../Avatar/Avatar'
import HashTags from '../HashTags/HashTags'
import styles from './PostItem.module.css'

interface PostItemProps {
  id?: string
  author: { userId: number; nickname: string; avatar: BreadKind; photoUrl: string | null }
  /** 화면에 적을 날짜나 시간 */
  when: string
  text: string
  /** 닉네임 옆에 붙는 것. 예: "작성자", 별점 */
  badge?: ReactNode
  tags?: string[]
  edited?: boolean
  /** 관리자가 숨긴 글. 쓴 사람에게만 보인다. */
  hidden?: boolean
  /** 글 아래에 놓는 버튼 */
  actions?: ReactNode
  /** 오른쪽 위에 놓는 메뉴 */
  menu?: ReactNode
  /** 주면 글 대신 보여준다. 그 자리에서 글을 고칠 때 쓴다. */
  editor?: ReactNode
  /** 좁은 자리에서 그림과 글자를 작게 쓴다. */
  compact?: boolean
}

/** 댓글이나 리뷰 하나 */
function PostItem({
  id, author, when, text, badge, tags = [], edited = false, hidden = false, actions, menu, editor, compact = false,
}: PostItemProps) {
  return (
    <li id={id} className={`${styles.post} ${compact ? styles.compact : ''}`}>
      <Avatar bread={author.avatar} photoUrl={author.photoUrl} size={compact ? 'small' : 'medium'} />
      <div className={styles.content}>
        <div className={styles.heading}>
          <Link to={`/user/${author.userId}`} className={styles.nickname}>{author.nickname}</Link>
          {badge}
          <span className={styles.date}>{when}{edited && ' · 수정됨'}</span>
          {hidden && <span className={styles.hidden}>관리자가 숨김 · 나에게만 보여요</span>}
        </div>
        {editor ?? (
          <>
            <p className={styles.text}>{text}</p>
            <HashTags tags={tags} />
            {actions}
          </>
        )}
      </div>
      {!editor && menu && <div className={styles.menu}>{menu}</div>}
    </li>
  )
}

export default PostItem
