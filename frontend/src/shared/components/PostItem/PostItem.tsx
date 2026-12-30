import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { BreadKind } from '../../lib/bread'
import { formatMonthDay } from '../../lib/date'
import Avatar from '../Avatar/Avatar'
import HashTags from '../HashTags/HashTags'
import styles from './PostItem.module.css'

interface PostItemProps {
  author: { userId: number; nickname: string; avatar: BreadKind; photoUrl: string | null }
  writtenOn: string
  text: string
  /** 닉네임 옆에 붙는 것. 예: "작성자", 별점 */
  badge?: ReactNode
  tags?: string[]
  edited?: boolean
  /** 글 아래에 놓는 버튼 */
  actions?: ReactNode
}

/** 댓글이나 리뷰 하나 */
function PostItem({ author, writtenOn, text, badge, tags = [], edited = false, actions }: PostItemProps) {
  return (
    <li className={styles.post}>
      <Avatar bread={author.avatar} photoUrl={author.photoUrl} />
      <div className={styles.content}>
        <div className={styles.heading}>
          <Link to={`/user/${author.userId}`} className={styles.nickname}>{author.nickname}</Link>
          {badge}
          <span className={styles.date}>{formatMonthDay(writtenOn)}{edited && ' · 수정됨'}</span>
        </div>
        <p className={styles.text}>{text}</p>
        <HashTags tags={tags} />
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </li>
  )
}

export default PostItem
