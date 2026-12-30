import type { BakeryTip } from '../../types'
import TipCard from '../TipCard/TipCard'
import styles from './TipGrid.module.css'

function TipGrid({ tips }: { tips: BakeryTip[] }) {
  return (
    <ul className={styles.grid}>
      {tips.map((tip) => <TipCard key={`${tip.author.userId}-${tip.visitedOn}-${tip.bakeryId}`} tip={tip} />)}
    </ul>
  )
}

export default TipGrid
