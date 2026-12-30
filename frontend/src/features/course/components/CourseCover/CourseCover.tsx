import defaultCover from '../../../../assets/course-cover-default.svg'
import styles from './CourseCover.module.css'

/** 올린 대표 사진을 보여주고, 없으면 모든 코스에 같은 기본 그림을 쓴다. */
function CourseCover({ imageUrl }: { imageUrl: string | null }) {
  return (
    <div className={styles.cover}>
      <img
        className={`${styles.image} ${imageUrl ? styles.photo : styles.default}`}
        src={imageUrl ?? defaultCover}
        alt=""
      />
    </div>
  )
}

export default CourseCover
