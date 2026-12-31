import { useState } from 'react'
import { Link } from 'react-router'
import { setReportStatus } from '../../../../features/moderation/adminApi'
import HideDialog from '../../../../features/moderation/components/HideDialog/HideDialog'
import { CONTENT_NAMES, contentPath, describeReason } from '../../../../features/moderation/describe'
import type { ReportGroup } from '../../../../features/moderation/types'
import Button from '../../../../shared/components/Button/Button'
import { formatElapsed } from '../../../../shared/lib/date'
import styles from './ReportPanel.module.css'

interface ReportPanelProps {
  group: ReportGroup
  onChanged: () => Promise<void>
}

/** 신고된 글과 신고 내용. 아직 끝나지 않은 신고면 처리 버튼을 보여준다. */
function ReportPanel({ group, onChanged }: ReportPanelProps) {
  const { content, status, reports, authorReportCount } = group
  const [hiding, setHiding] = useState(false)
  const [working, setWorking] = useState(false)
  const [failed, setFailed] = useState(false)
  const open = status === 'RECEIVED' || status === 'CHECKING'

  async function handleStatus(next: 'checking' | 'dismissed') {
    setWorking(true)
    setFailed(false)
    try {
      await setReportStatus(group, next)
      await onChanged()
    } catch {
      setFailed(true)
    } finally {
      setWorking(false)
    }
  }

  return (
    <section className={styles.panel} aria-label="신고 자세히">
      <div className={styles.top}>
        <span className={styles.kind}>신고된 {CONTENT_NAMES[group.type].label}</span>
        {content && !content.hidden && <Link to={contentPath(content)} target="_blank" className={styles.link}>서비스에서 보기</Link>}
      </div>
      {content ? (
        <div className={styles.content}>
          {content.title && <strong className={styles.title}>{content.title}</strong>}
          <p className={styles.text}>{content.rating !== null && `${content.rating}점 · `}{content.text}</p>
          <Link to={`/admin/users/${content.author.userId}`} className={styles.author}>
            {content.author.nickname} · 신고 {authorReportCount}번 받음
          </Link>
        </div>
      ) : <p className={styles.content}>작성자가 글을 지웠거나 비공개로 바꿨어요. 신고만 끝내면 돼요.</p>}

      <h3 className={styles.heading}>신고 내용</h3>
      <ul>
        {reports.map((report, index) => (
          <li key={index} className={styles.report}>
            <strong className={styles.reason}>{describeReason(report.reason)}</strong>
            <span className={styles.detail}>{report.detail ?? <span className="muted">적은 내용 없음</span>}</span>
            <span className={styles.when}>{formatElapsed(report.createdAt)}</span>
          </li>
        ))}
      </ul>

      {open && (
        <>
          <h3 className={styles.heading}>어떻게 처리할까요?</h3>
          <div className={styles.actions}>
            {status === 'RECEIVED' && content && (
              <Button variant="secondary" disabled={working} onClick={() => handleStatus('checking')}>확인 중으로 두기</Button>
            )}
            <Button variant={content ? 'secondary' : 'primary'} disabled={working} onClick={() => handleStatus('dismissed')}>
              {content ? '문제 없음' : '신고 끝내기'}
            </Button>
            {content && <Button disabled={working} onClick={() => setHiding(true)}>숨기고 끝내기</Button>}
          </div>
          {failed && <p className="error-text" role="alert">처리하지 못했어요. 다시 눌러주세요.</p>}
          <p className={styles.note}>끝내면 신고한 사람에게 결과를 알려요. 누가 신고했는지는 관리자와 작성자 모두에게 보이지 않아요.</p>
        </>
      )}
      {hiding && (
        <HideDialog
          target={group}
          initialReason={group.topReason}
          onHidden={() => { setHiding(false); void onChanged() }}
          onClose={() => setHiding(false)}
        />
      )}
    </section>
  )
}

export default ReportPanel
