import { BREADS, type BreadKind } from '../../lib/bread'
import styles from './Avatar.module.css'

interface AvatarProps {
  bread: BreadKind
  /** 직접 올린 사진. 있으면 빵 그림 대신 보여준다. */
  photoUrl?: string | null
  size?: 'small' | 'medium' | 'large' | 'hero'
}

/** 도트가 고르게 보이도록 빵 그림은 13의 배수로 둔다. */
const BREAD_SIZE = { small: 26, medium: 39, large: 65, hero: 78 }

/** 프로필 그림. 옆에 이름이 함께 나오므로 alt를 비워 둔다. */
function Avatar({ bread, photoUrl, size = 'medium' }: AvatarProps) {
  const { image, tile } = BREADS[bread]
  return (
    <span className={`${styles.avatar} ${styles[size]}`} style={{ backgroundColor: tile }}>
      {photoUrl
        ? <img className={styles.photo} src={photoUrl} alt="" />
        : <img src={image} width={BREAD_SIZE[size]} height={BREAD_SIZE[size]} alt="" />}
    </span>
  )
}

export default Avatar
