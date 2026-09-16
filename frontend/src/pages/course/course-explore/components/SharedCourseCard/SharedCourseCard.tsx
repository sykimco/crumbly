import Badge from '../../../../../shared/components/Badge/Badge'
import ImageCard from '../../../../../shared/components/ImageCard/ImageCard'
import type { SharedCourse } from '../../types'
import styles from './SharedCourseCard.module.css'

type SharedCourseCardProps = {
  course: SharedCourse
  rank?: number
}

function SharedCourseCard({
  course,
  rank,
}: SharedCourseCardProps) {
        return (
            <ImageCard
            imageSrc={course.imageSrc}
            imageAlt={`${course.title} 대표 이미지`}
            className={styles.card}
            imageClassName={styles.imageArea}
            overlay={
                <div className={styles.overlay}>
                {rank !== undefined && (
                    <span
                    className={styles.rank}
                    aria-label={`${rank}위`}
                    >
                    {rank}
                    </span>
                )}

                <span className={styles.likeCount}>
                    ♥ {course.likeCount}
                </span>
                </div>
            }
            >
            <div className={styles.courseInfo}>
                <div className={styles.summary}>
                <span>◷ {course.duration}</span>
                <span>빵집 {course.bakeryCount}곳</span>
                </div>

                <h3 className={styles.title}>
                {course.title}
                </h3>

                <p className={styles.description}>
                {course.description}
                </p>

                <div
                className={styles.tags}
                aria-label="코스 태그"
                >
                {course.tags.map((tag) => (
                    <Badge
                    key={tag}
                    content={`#${tag}`}
                    />
                ))}
                </div>

                <footer className={styles.footer}>
                <div className={styles.author}>
                    <span
                    className={styles.profile}
                    aria-hidden="true"
                    >
                    {course.author.slice(0, 1)}
                    </span>

                    <span>{course.author}</span>
                    <time>{course.sharedAt}</time>
                </div>

                <button
                    type="button"
                    className={styles.bookmarkButton}
                    aria-label={`${course.title} 저장`}
                >
                    ♡
                </button>
                </footer>
            </div>
            </ImageCard>
        )
        }

export default SharedCourseCard