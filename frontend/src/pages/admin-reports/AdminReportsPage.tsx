import { useState } from 'react'
import { getReportGroups } from '../../features/moderation/adminApi'
import { contentKey } from '../../features/moderation/describe'
import { useAdminOutlet } from '../../features/moderation/openReports'
import ChipGroup from '../../shared/components/ChipGroup/ChipGroup'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import styles from './AdminReportsPage.module.css'
import ReportList from './components/ReportList/ReportList'
import ReportPanel from './components/ReportPanel/ReportPanel'

async function loadReports(signal?: AbortSignal) {
  const [open, done] = await Promise.all([getReportGroups(true, signal), getReportGroups(false, signal)])
  return { open, done }
}

/** 왼쪽에서 신고된 글을 고르고 오른쪽에서 내용과 이유를 읽고 처리한다. */
function AdminReportsPage() {
  const { onReportsChanged } = useAdminOutlet()
  const { data, failed, setData } = useAsync(loadReports)
  const [tab, setTab] = useState<'open' | 'done'>('open')
  const [picked, setPicked] = useState<string | null>(null)

  async function handleChanged() {
    setData(await loadReports())
    onReportsChanged()
  }

  const groups = data?.[tab] ?? []
  const shown = groups.find((group) => contentKey(group) === picked) ?? groups[0]

  return (
    <>
      <PageHeader title="신고" description="같은 글에 온 신고는 하나로 묶고, 많이 온 것부터 보여줘요." />
      {!data && <PageStatus failed={failed} failedMessage="신고를 불러오지 못했어요." />}
      {data && (
        <>
          <div className={styles.filters}>
            <ChipGroup
              label="처리 상태"
              options={[
                { value: 'open', label: `처리할 신고 ${data.open.length}` }, { value: 'done', label: `끝난 신고 ${data.done.length}` },
              ]}
              selected={tab}
              onSelect={(next) => { setTab(next); setPicked(null) }}
            />
          </div>
          {shown ? (
            <div className={styles.columns}>
              <ReportList groups={groups} selected={shown} onSelect={(group) => setPicked(contentKey(group))} />
              <ReportPanel key={contentKey(shown)} group={shown} onChanged={handleChanged} />
            </div>
          ) : <EmptyState look="plain" message={tab === 'open' ? '처리할 신고가 없어요.' : '아직 끝낸 신고가 없어요.'} />}
        </>
      )}
    </>
  )
}

export default AdminReportsPage
