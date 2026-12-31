import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Author } from '../../types/author'
import Avatar from '../Avatar/Avatar'
import styles from './ArticleHead.module.css'

interface ArticleHeadProps {
  /** 제목 위의 짧은 한 줄. 예: 코스가 지나는 동네 */
  kicker?: ReactNode
  title: string
  author: Author
  /** 닉네임 아래의 날짜와 조회 수 */
  meta: ReactNode
  /** 작성자 줄 오른쪽에 놓는 팔로우 버튼이나 내 글 메뉴 */
  action?: ReactNode
}

/** 코스와 글 상세의 맨 위. 제목을 먼저, 쓴 사람을 그다음에 보여준다. */
function ArticleHead({ kicker, title, author, meta, action }: ArticleHeadProps) {
  return (
    <header className={styles.head}>
      {kicker && <p className={styles.kicker}>{kicker}</p>}
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.writer}>
        <Avatar bread={author.avatar} photoUrl={author.photoUrl} />
        <div className={styles.name}>
          <Link to={`/user/${author.userId}`} className={styles.nickname}>{author.nickname}</Link>
          <span className={styles.meta}>{meta}</span>
        </div>
        {action}
      </div>
    </header>
  )
}

export default ArticleHead
