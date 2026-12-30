import { BREADS, type BreadName } from '../../lib/bread'
import BreadImage from '../BreadImage/BreadImage'
import styles from './BreadTile.module.css'

interface BreadTileProps {
  bread: BreadName
  size: number
  breadSize: number
  shape?: 'square' | 'circle'
  /** 방문 순서. 왼쪽 위에 겹쳐 보여준다. */
  order?: number
}

function BreadTile({ bread, size, breadSize, shape = 'square', order }: BreadTileProps) {
  return (
    <span
      className={`${styles.tile} ${styles[shape]}`}
      style={{ width: size, height: size, backgroundColor: BREADS[bread].tile }}
    >
      <BreadImage bread={bread} size={breadSize} />
      {order !== undefined && <span className={styles.order}>{order}</span>}
    </span>
  )
}

export default BreadTile
