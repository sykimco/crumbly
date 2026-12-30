import { Link } from 'react-router'
import eyeIcon from '../../../../assets/icons/eye.svg'
import flagIcon from '../../../../assets/icons/flag.svg'
import heartFilledIcon from '../../../../assets/icons/heart-filled.svg'
import heartIcon from '../../../../assets/icons/heart.svg'
import CourseSource from '../../../../features/course/components/CourseSource/CourseSource'
import { describeDistricts } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import CopyLinkButton from '../../../../shared/components/CopyLinkButton/CopyLinkButton'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './CourseHeader.module.css'

interface CourseHeaderProps {
  course: Course
  /** 내가 공개한 코스 */
  mine: boolean
  onLike: (liked: boolean) => void
  onTake: () => void
}

function CourseHeader({ course, mine, onLike, onTake }: CourseHeaderProps) {
  const { courseId, title, stops, author, source, liked, likeCount, viewCount, takenCount } = course
  return (
    <>
      <div className={styles.heading}>
        <h1 className={styles.title}><span className={styles.count}>{stops.length}곳</span>{title}</h1>
        <p className={styles.author}>
          대전 {describeDistricts(stops)}
          <span className={styles.divider} aria-hidden="true">|</span>
          <Link to={`/user/${author.userId}`}>{author.nickname}</Link> 님이 다녀온 코스
        </p>
        {source && <p className={styles.source}><CourseSource source={source} /></p>}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.like}
          aria-pressed={liked}
          aria-label={`좋아요 ${likeCount}`}
          onClick={() => onLike(!liked)}
        >
          <Icon src={liked ? heartFilledIcon : heartIcon} size={26} />{likeCount}
        </button>
        <span className={styles.views}><Icon src={eyeIcon} size={27} /><span className="sr-only">조회</span>{viewCount}</span>
        {takenCount > 0 && <span>{takenCount}명이 가져갔어요</span>}
        <div className={styles.buttons}>
          <CopyLinkButton />
          {mine
            ? <ButtonLink to={`/course/my/${courseId}/edit`}>코스 고치기</ButtonLink>
            : <Button onClick={onTake}><Icon src={flagIcon} />이 코스 가져오기</Button>}
        </div>
      </div>
    </>
  )
}

export default CourseHeader
