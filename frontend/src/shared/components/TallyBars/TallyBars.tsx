import { useState } from 'react'
import styles from './TallyBars.module.css'

export interface TallyBar {
  label: string
  count: number
  /** 여러 묶음을 한 목록에 섞을 때 앞에 적는 이름. 예: '가게' */
  group?: string
}

interface TallyBarsProps {
  /** 많은 순서로 놓인 항목 */
  items: TallyBar[]
  /** 막대를 가득 채우는 수. 나란히 놓은 목록의 길이를 견줄 수 있게 바깥에서 정한다. */
  max: number
}

const SHORT_LENGTH = 5

/** 몇 명이 골랐는지 견주는 가로 막대. 다섯 개가 넘으면 나머지는 접어 둔다. */
function TallyBars({ items, max }: TallyBarsProps) {
  const [expanded, setExpanded] = useState(false)
  const hiddenCount = items.length - SHORT_LENGTH

  return (
    <div>
      <ul className={styles.list}>
        {(expanded ? items : items.slice(0, SHORT_LENGTH)).map(({ label, count, group }) => (
          <li key={`${group}/${label}`} className={styles.item}>
            <span className={`${styles.bar} ${count === items[0].count ? styles.first : ''}`} style={{ width: `${(count / max) * 100}%` }} />
            {group && <span className={styles.group}>{group}</span>}
            <span className={styles.label}>{label}</span>
            <strong className={styles.count}>{count}<span className="sr-only">명</span></strong>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button type="button" className={styles.more} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? '접기' : `${hiddenCount}개 더 보기`}
        </button>
      )}
    </div>
  )
}

export default TallyBars
