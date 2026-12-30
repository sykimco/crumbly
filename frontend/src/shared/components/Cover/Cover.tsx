import loaf from '../../../assets/breads/loaf.svg'
import styles from './Cover.module.css'

interface CoverProps {
  imageUrl: string | null
  /** 사진이 없을 때 놓는 식빵의 크기. 도트가 고르게 보이도록 13의 배수를 쓴다. */
  breadSize?: number
  /** 높이와 모서리는 놓이는 자리에서 정한다. */
  className?: string
}

/** 코스와 빵집의 대표 사진. 사진이 없으면 어디서나 같은 식빵을 보여준다. */
function Cover({ imageUrl, breadSize = 104, className = '' }: CoverProps) {
  return (
    <span className={`${styles.cover} ${className}`}>
      {imageUrl
        ? <img className={styles.photo} src={imageUrl} alt="" />
        : <img src={loaf} width={breadSize} height={breadSize} alt="" />}
    </span>
  )
}

export default Cover
