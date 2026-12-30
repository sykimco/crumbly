import type { BakeryTip } from '../../../../features/course/types'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './BakeryPreview.module.css'

/** 지도에서 고른 빵집의 최근 한 줄 */
function BakeryPreview({ name, tip }: { name: string; tip: BakeryTip | null }) {
  return (
    <div className={styles.preview}>
      <h2 className="sub-title">{name}</h2>
      {tip ? (
        <>
          <p>{tip.text}</p>
          <p className={styles.from}>{tip.author.nickname} · {formatMonthDay(tip.visitedOn)}</p>
        </>
      ) : <p className={styles.from}>아직 다녀온 사람이 남긴 한 줄이 없어요.</p>}
    </div>
  )
}

export default BakeryPreview
