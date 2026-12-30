import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import Button from '../../../../shared/components/Button/Button'
import { breadOfBakery } from '../../../../shared/lib/bread'
import styles from './PickedBar.module.css'

const MAX_TILES = 4

function PickedBar({ bakeryIds, onCreate }: { bakeryIds: number[]; onCreate: () => void }) {
  return (
    <div className={styles.bar} role="region" aria-label="담은 빵집">
      <span className={styles.tiles}>
        {bakeryIds.slice(0, MAX_TILES).map((id) => (
          <BreadTile key={id} bread={breadOfBakery(id)} size={44} breadSize={39} />
        ))}
      </span>
      <strong className={styles.count}>{bakeryIds.length}곳 담았어요</strong>
      <Button onClick={onCreate}>이 빵집들로 코스 만들기</Button>
    </div>
  )
}

export default PickedBar
