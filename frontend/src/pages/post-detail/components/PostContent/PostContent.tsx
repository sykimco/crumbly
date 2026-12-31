import linkIcon from '../../../../assets/icons/link.svg'
import StoryBody from '../../../../features/editor/components/StoryBody/StoryBody'
import ReportMenu from '../../../../features/moderation/components/ReportMenu/ReportMenu'
import FollowButton from '../../../../features/user/components/FollowButton/FollowButton'
import type { Post } from '../../../../features/user/types'
import ArticleHead from '../../../../shared/components/ArticleHead/ArticleHead'
import Icon from '../../../../shared/components/Icon/Icon'
import LikeButton from '../../../../shared/components/LikeButton/LikeButton'
import MoreMenu from '../../../../shared/components/MoreMenu/MoreMenu'
import Notice from '../../../../shared/components/Notice/Notice'
import { formatElapsed } from '../../../../shared/lib/date'
import AttachedCourseCard from '../AttachedCourseCard/AttachedCourseCard'
import styles from './PostContent.module.css'

interface PostContentProps {
  post: Post
  mine: boolean
  isFollowing: boolean
  likeFailed: boolean
  onLike: (liked: boolean) => void
  onFollow: (following: boolean) => Promise<void>
  onEdit: () => void
  onDelete: () => void
}

/** 제목, 쓴 사람, 글, 붙인 코스와 링크를 위에서부터 읽는다. */
function PostContent({
  post, mine, isFollowing, likeFailed, onLike, onFollow, onEdit, onDelete,
}: PostContentProps) {
  const { postId, author, hidden, writtenAt, edited, title, text, content, links, course, liked, likeCount } = post
  return (
    <article className={styles.content}>
      <ArticleHead
        title={title}
        author={author}
        meta={<>{formatElapsed(writtenAt)}{edited && ' · 수정됨'}</>}
        action={mine
          ? <MoreMenu label="글 메뉴" items={[{ label: '수정', onSelect: onEdit }, { label: '삭제', danger: true, onSelect: onDelete }]} />
          : (
            <>
              <FollowButton nickname={author.nickname} following={isFollowing} onChange={onFollow} />
              <ReportMenu label="글 메뉴" target={{ type: 'POST', id: postId, subject: { author: author.nickname, text: title } }} />
            </>
          )}
      />
      {hidden && <Notice>관리자가 숨긴 글이라 나에게만 보여요.</Notice>}
      <StoryBody text={text} content={content} />
      {course && <AttachedCourseCard course={course} />}
      {links.length > 0 && (
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link}><a href={link} target="_blank" rel="noopener noreferrer nofollow" className={styles.link}><Icon src={linkIcon} /><span>{link}</span></a></li>
          ))}
        </ul>
      )}
      <div className={styles.reactions}>
        <p>글이 마음에 들었나요?</p>
        <div className={styles.buttons}>
          <LikeButton liked={liked} count={likeCount} onChange={onLike} />
        </div>
        {likeFailed && <p className="error-text" role="alert">좋아요를 저장하지 못했어요. 다시 눌러주세요.</p>}
      </div>
    </article>
  )
}

export default PostContent
