import { useEffect, useEffectEvent, useState } from 'react'
import Badge from '../../../../shared/components/Badge/Badge'
import Button from '../../../../shared/components/Button/Button'
import DataTable from '../../../../shared/components/DataTable/DataTable'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { formatDateTime } from '../../../../shared/lib/date'
import { getSyncStatus, startSync, type SyncRun } from '../../api'
import SkippedTable from '../SkippedTable/SkippedTable'
import styles from './SyncResult.module.css'

const POLL_INTERVAL = 5_000
const COLUMNS = [
  { label: '받은 시각', width: '22%' }, { label: '결과', width: '12%' }, { label: '바뀐 내용', width: '48%' }, { label: '저장 못 함', width: '18%' },
]

/** 마지막으로 받은 결과와 지난 기록. 받는 동안에는 끝날 때까지 다시 확인한다. */
function SyncResult() {
  const { data: status, failed, setData } = useAsync(getSyncStatus)
  const [startFailed, setStartFailed] = useState(false)
  const running = status?.running ?? false
  const poll = useEffectEvent(() => { getSyncStatus().then(setData, () => {}) })

  useEffect(() => {
    if (!running) return
    const timer = setInterval(poll, POLL_INTERVAL)
    return () => clearInterval(timer)
  }, [running])

  if (!status) return <PageStatus failed={failed} failedMessage="수집 결과를 불러오지 못했어요." />

  async function handleStart() {
    setStartFailed(false)
    try {
      await startSync()
      setData(await getSyncStatus())
    } catch {
      setStartFailed(true)
    }
  }

  const { runs } = status
  const latest = runs[0]

  return (
    <div className={styles.sections}>
      <section className={styles.latest} aria-label="마지막 수집">
        <div className={styles.top}>
          {running
            ? <strong>지금 받고 있어요. 몇 분 걸려요.</strong>
            : latest
              ? <><RunBadge run={latest} /><strong>{formatDateTime(latest.finishedAt)}에 {latest.succeeded ? '받아왔어요' : '받지 못했어요'}</strong></>
              : <strong>아직 받은 기록이 없어요.</strong>}
          <Button variant="secondary" className={styles.start} disabled={running} onClick={handleStart}>지금 다시 받기</Button>
        </div>
        {startFailed && <p className="error-text" role="alert">시작하지 못했어요. 공공데이터 인증키가 있는지 확인해주세요.</p>}
        {latest && (latest.succeeded ? <Counts counts={latest.counts} /> : <p>{latest.error} 예전 목록을 그대로 쓰고 있어요.</p>)}
      </section>

      {/* 새로 받으면 저장하지 못한 목록도 바뀐다. */}
      <SkippedTable key={latest?.finishedAt} />

      <section>
        <SectionTitle>지난 수집 기록</SectionTitle>
        <DataTable label="지난 수집 기록" columns={COLUMNS} empty={runs.length === 0 && '아직 받은 기록이 없어요.'}>
          {runs.map((run) => (
            <tr key={run.startedAt}>
              <td className="muted">{formatDateTime(run.startedAt)}</td>
              <td><RunBadge run={run} /></td>
              <td>{run.succeeded ? `새로 생김 ${run.counts.added} · 문 닫음 ${run.counts.closed}` : run.error}</td>
              <td className="muted">{run.succeeded ? `${run.counts.skipped.toLocaleString()}곳` : '–'}</td>
            </tr>
          ))}
        </DataTable>
      </section>
    </div>
  )
}

function RunBadge({ run }: { run: SyncRun }) {
  return run.succeeded ? <Badge tone="good">성공</Badge> : <Badge tone="alert">실패</Badge>
}

function Counts({ counts }: { counts: SyncRun['counts'] }) {
  const items = [
    { label: '받은 빵집', value: counts.open }, { label: '새로 생김', value: counts.added }, { label: '문 닫음', value: counts.closed },
    { label: '한 매장으로 합침', value: counts.merged }, { label: '저장하지 못함', value: counts.skipped },
  ]
  return (
    <dl className={styles.counts}>
      {items.map(({ label, value }) => (
        <div key={label} className={styles.count}><dt className="muted">{label}</dt><dd className={styles.value}>{value.toLocaleString()}</dd></div>
      ))}
    </dl>
  )
}

export default SyncResult
