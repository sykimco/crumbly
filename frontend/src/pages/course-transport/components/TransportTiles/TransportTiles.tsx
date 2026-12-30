import { TRANSPORT_LABELS, TRANSPORTS } from '../../../../features/course/describe'
import { TRANSPORT_ICONS } from '../../../../features/course/transportIcons'
import type { CourseCounts, Transport } from '../../../../features/course/types'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './TransportTiles.module.css'

const DESCRIPTIONS: Record<Transport, string> = {
  WALK: '가까운 빵집을 걸어서',
  TRANSIT: '지하철과 버스로 편하게',
  CAR: '멀리 있는 빵집까지',
}

interface TransportTilesProps {
  /** 아직 모르면 null이고, 그동안은 수를 적지 않는다. */
  counts: CourseCounts['transports'] | null
  selected: Transport
  onSelect: (transport: Transport) => void
}

function TransportTiles({ counts, selected, onSelect }: TransportTilesProps) {
  return (
    <div className={styles.tiles} role="group" aria-label="이동수단">
      {TRANSPORTS.map((transport) => (
        <button
          key={transport}
          type="button"
          className={styles.tile}
          aria-pressed={transport === selected}
          onClick={() => onSelect(transport)}
        >
          <span className={styles.icon}><Icon src={TRANSPORT_ICONS[transport]} size={34} /></span>
          <span>
            <strong className={styles.name}>
              {TRANSPORT_LABELS[transport]}{' '}
              {counts && <span className={styles.count}>{counts[transport] ?? 0}</span>}
            </strong>
            <span className="muted">{DESCRIPTIONS[transport]}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

export default TransportTiles
