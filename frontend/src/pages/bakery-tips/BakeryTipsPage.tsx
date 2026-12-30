import { useState } from 'react'
import { useSession } from '../../features/auth/session'
import { getBakeryTips } from '../../features/course/api'
import TipGrid from '../../features/course/components/TipGrid/TipGrid'
import ChipGroup from '../../shared/components/ChipGroup/ChipGroup'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import ResultCount from '../../shared/components/ResultCount/ResultCount'
import { useAsync } from '../../shared/hooks/useAsync'
import { DISTRICT_OPTIONS } from '../../shared/lib/district'
import styles from './BakeryTipsPage.module.css'

function BakeryTipsPage() {
  const { profile } = useSession()
  const { data: tips, failed } = useAsync(() => getBakeryTips(), String(profile?.id))
  const [district, setDistrict] = useState('')
  const [noWaitOnly, setNoWaitOnly] = useState(false)

  if (!tips) return <PageStatus failed={failed} failedMessage="한 줄을 불러오지 못했어요." />

  const visible = tips.filter((tip) => (!district || tip.district === district) && (!noWaitOnly || tip.waitMinutes === 0))

  return (
    <>
      <div className={styles.band}>
        <div className="container-inline">
          <PageHeader
            eyebrow="빵집"
            title="다녀온 사람의 한 줄"
            description="얼마나 기다렸는지, 무엇이 남아 있었는지 먼저 확인하고 출발하세요."
          />
        </div>
      </div>
      <div className={`container-inline ${styles.content}`}>
        <div className={styles.filters}>
          <ChipGroup label="동네" options={DISTRICT_OPTIONS} selected={district} onSelect={setDistrict} />
          <label className={styles.noWait}>
            <input type="checkbox" checked={noWaitOnly} onChange={(event) => setNoWaitOnly(event.target.checked)} />
            바로 입장한 곳만
          </label>
        </div>
        <ResultCount count={visible.length} />
        <TipGrid tips={visible} />
        {visible.length === 0 && <EmptyState message="조건에 맞는 한 줄이 아직 없어요." />}
      </div>
    </>
  )
}

export default BakeryTipsPage
