import loaf from '../../../../assets/breads/loaf.svg'
import { BREADS, type BreadKind } from '../../../../shared/lib/bread'
import styles from './BreadTile.module.css'

interface BreadTileProps {
  /** 이 빵집에서 가장 많이 먹은 빵. 모르면 식빵을 그린다. */
  kind: BreadKind | null
  /** 도트가 고르게 보이도록 13의 배수를 쓴다. */
  breadSize: number
  /** 크기는 놓이는 자리에서 정한다. */
  className?: string
}

/** 빵집을 나타내는 작은 빵 그림. 가게 사진이 거의 없어서 사진 자리에 쓴다. */
function BreadTile({ kind, breadSize, className = '' }: BreadTileProps) {
  return (
    <span className={`${styles.tile} ${className}`} style={kind ? { backgroundColor: BREADS[kind].tile } : undefined}>
      <img src={kind ? BREADS[kind].image : loaf} width={breadSize} height={breadSize} alt="" />
    </span>
  )
}

export default BreadTile
