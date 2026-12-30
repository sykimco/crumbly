import styles from './DistrictTiles.module.css'

interface DistrictTilesProps {
  /** district가 null이면 전체. 코스 수를 아직 모르면 적지 않는다. */
  tiles: { district: string | null; count: number | null | undefined }[]
  selected: string | null
  onSelect: (district: string | null) => void
}

function DistrictTiles({ tiles, selected, onSelect }: DistrictTilesProps) {
  return (
    <div className={styles.tiles} role="group" aria-label="동네">
      {tiles.map(({ district, count }) => (
        <button
          key={district ?? 'all'}
          type="button"
          className={styles.tile}
          aria-pressed={district === selected}
          onClick={() => onSelect(district)}
        >
          <strong className={styles.name}>{district ?? '전체'}</strong>
          코스{count != null && ` ${count}개`}
        </button>
      ))}
    </div>
  )
}

export default DistrictTiles
