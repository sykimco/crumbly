import { describeWait } from '../../../../features/course/describe'
import type { BakeryTip } from '../../../../features/course/types'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './VisitTipList.module.css'

interface VisitTipListProps {
  tips: BakeryTip[]
  onAuthorClick: (userId: number) => void
}

function VisitTipList({ tips, onAuthorClick }: VisitTipListProps) {
  return (
    <section aria-labelledby="tips-title">
      <h2 id="tips-title" className="section-title">다녀온 사람들의 한 줄</h2>
      {tips.length === 0 && <p className={styles.empty}>아직 남긴 한 줄이 없어요.</p>}
      <ul>
        {tips.map((tip) => (
          <li key={tip.courseId} className={styles.tip}>
            <BreadTile bread={tip.author.avatar} size={48} breadSize={39} shape="circle" />
            <div className={styles.content}>
              <p className={styles.when}>
                {tip.waitMinutes !== null && <strong>{describeWait(tip.waitMinutes)}</strong>}
                <span>{formatMonthDay(tip.visitedOn)} {tip.arrivedAt}</span>
              </p>
              <p>{tip.text}</p>
              <button type="button" className={styles.author} onClick={() => onAuthorClick(tip.author.userId)}>
                {tip.author.nickname}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default VisitTipList
