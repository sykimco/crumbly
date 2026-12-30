import styles from './DistrictTiles.module.css'

interface DistrictTilesProps {
  tiles: { name: string; count: number }[]
  selected: string
  onSelect: (name: string) => void
}

function DistrictTiles({ tiles, selected, onSelect }: DistrictTilesProps) {
  return (
    <div className={styles.tiles} role="group" aria-label="동네">
      {tiles.map(({ name, count }) => (
        <button key={name} type="button" className={styles.tile} aria-pressed={name === selected} onClick={() => onSelect(name)}>
          <strong className={styles.name}>{name}</strong>
          코스 {count}개
        </button>
      ))}
    </div>
  )
}

export default DistrictTiles
