import { Link } from 'react-router'
import heartFilledIcon from '../../../../assets/icons/heart-filled.svg'
import heartIcon from '../../../../assets/icons/heart.svg'
import routeIcon from '../../../../assets/icons/route.svg'
import talkIcon from '../../../../assets/icons/talk.svg'
import { coverUrl } from '../../../../shared/api/images'
import Avatar from '../../../../shared/components/Avatar/Avatar'
import Cover from '../../../../shared/components/Cover/Cover'
import Icon from '../../../../shared/components/Icon/Icon'
import { formatElapsed } from '../../../../shared/lib/date'
import type { Post } from '../../types'
import styles from './PostCard.module.css'

interface PostCardProps {
  post: Post
  onLike: (liked: boolean) => void
}

/** 목록에 놓는 글 카드. 위쪽에 대표 사진을 보여주고, 없으면 식빵 그림을 둔다. */
function PostCard({ post, onLike }: PostCardProps) {
  const { postId, author, writtenAt, title, text, coverImageId, course, liked, likeCount, commentCount } = post

  return (
    <article className={styles.card}>
      <Cover imageUrl={coverUrl(coverImageId)} breadSize={130} className={styles.cover} />
      <div className={styles.body}>
        <div className={styles.writer}>
          <Avatar bread={author.avatar} photoUrl={author.photoUrl} size="small" />
          <Link to={`/user/${author.userId}`} className={styles.nickname}>{author.nickname}</Link>
          <span className={styles.date}>{formatElapsed(writtenAt)}</span>
        </div>
        <h2 className={styles.title}><Link to={`/user/${author.userId}/feed/${postId}`} className={styles.open}>{title}</Link></h2>
        <p className={styles.text}>{text}</p>
        {course && (
          <Link to={`/course/${course.courseId}`} className={styles.course}><Icon src={routeIcon} size={18} /><span>{course.title}</span></Link>
        )}
        <div className={styles.bottom}>
          <button type="button" className={styles.count} aria-pressed={liked} aria-label={`좋아요 ${likeCount}`} onClick={() => onLike(!liked)}>
            <Icon src={liked ? heartFilledIcon : heartIcon} />{likeCount}
          </button>
          <span className={styles.count}><Icon src={talkIcon} /><span className="sr-only">댓글</span>{commentCount}</span>
        </div>
      </div>
    </article>
  )
}

export default PostCard
