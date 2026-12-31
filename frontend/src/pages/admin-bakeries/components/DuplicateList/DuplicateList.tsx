import { useState } from 'react'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import Notice from '../../../../shared/components/Notice/Notice'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { getDuplicates } from '../../api'
import DuplicateCard from '../DuplicateCard/DuplicateCard'
import styles from './DuplicateList.module.css'

function DuplicateList() {
  const { data, failed, setData } = useAsync(getDuplicates)
  const [notice, setNotice] = useState<string | null>(null)

  if (!data) return <PageStatus failed={failed} failedMessage="중복 의심 빵집을 불러오지 못했어요." />

  return (
    <div className={styles.list}>
      {notice && <Notice>{notice}</Notice>}
      {data.total === 0
        ? <EmptyState look="plain" message="같은 가게로 보이는 빵집이 없어요." />
        : <p className="muted">이름과 위치가 비슷해서 같은 가게로 보이는 곳이 {data.total.toLocaleString()}쌍 있어요.{data.total > data.pairs.length && ` 먼저 ${data.pairs.length}쌍을 보여줘요.`}</p>}
      {data.pairs.map((pair) => (
        <DuplicateCard
          key={pair.candidates.map(({ bakeryId }) => bakeryId).join('-')}
          pair={pair}
          onDone={async (message) => {
            setData(await getDuplicates())
            setNotice(message)
          }}
        />
      ))}
    </div>
  )
}

export default DuplicateList
