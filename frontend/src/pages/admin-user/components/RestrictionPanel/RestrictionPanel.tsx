import { useState, type FormEvent } from 'react'
import { releaseUser, restrictUser, type Restriction } from '../../../../features/user/adminApi'
import Button from '../../../../shared/components/Button/Button'
import ChipGroup from '../../../../shared/components/ChipGroup/ChipGroup'
import Field from '../../../../shared/components/Field/Field'
import TextArea from '../../../../shared/components/TextField/TextArea'
import { describeAdmin } from '../../../../shared/lib/adminLog'
import { formatDateTime, formatMonthDay } from '../../../../shared/lib/date'
import type { RestrictionRecord } from '../../api'
import styles from './RestrictionPanel.module.css'

const MAX_REASON = 200
const TERMS = [
  { value: '3', label: '3일' }, { value: '7', label: '7일' }, { value: '30', label: '30일' }, { value: '', label: '풀 때까지' },
]

interface RestrictionPanelProps {
  userId: number
  /** 관리자는 권한을 먼저 빼야 제한할 수 있다. */
  admin: boolean
  current: Restriction | null
  records: RestrictionRecord[]
  onChanged: () => Promise<void>
}

/** 회원이 글을 쓰지 못하게 하거나, 걸어 둔 제한을 푼다. */
function RestrictionPanel({ userId, admin, current, records, onChanged }: RestrictionPanelProps) {
  const [days, setDays] = useState('7')
  const [reason, setReason] = useState('')
  const [working, setWorking] = useState(false)
  const [failed, setFailed] = useState(false)

  async function run(action: () => Promise<void>) {
    setWorking(true)
    setFailed(false)
    try {
      await action()
      await onChanged()
      setReason('')
    } catch {
      setFailed(true)
    } finally {
      setWorking(false)
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    void run(() => restrictUser(userId, days ? Number(days) : null, reason.trim()))
  }

  return (
    <aside className={styles.panel} aria-label="이용 제한">
      {current ? (
        <>
          <h2 className={styles.title}>이용 제한 중이에요</h2>
          <p className="muted">{current.until ? `${formatDateTime(current.until)}까지` : '관리자가 풀 때까지'} · {current.reason}</p>
          <Button variant="secondary" disabled={working} onClick={() => run(() => releaseUser(userId))}>제한 풀기</Button>
        </>
      ) : admin ? (
        <>
          <h2 className={styles.title}>이용 제한하기</h2>
          <p className="muted">관리자는 제한할 수 없어요. 관리자 권한을 먼저 빼주세요.</p>
        </>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2 className={styles.title}>이용 제한하기</h2>
          <p className="muted">글, 코스, 댓글, 리뷰를 쓰거나 고칠 수 없어요. 읽기와 탈퇴는 그대로 할 수 있어요.</p>
          <Field label="기간"><ChipGroup label="기간" options={TERMS} selected={days} onSelect={setDays} /></Field>
          <TextArea
            label="이유"
            note="사용자에게 그대로 보여요"
            rows={3}
            value={reason}
            maxLength={MAX_REASON}
            onChange={(event) => setReason(event.target.value)}
          />
          <Button type="submit" disabled={!reason.trim() || working}>제한하기</Button>
        </form>
      )}
      {failed && <p className="error-text" role="alert">처리하지 못했어요. 다시 눌러주세요.</p>}

      <section>
        <h3 className={styles.heading}>제한 기록</h3>
        {records.length === 0 && <p className="muted">전에 제한한 적이 없어요.</p>}
        <ul className={styles.records}>
          {records.map((record) => (
            <li key={record.startedAt}>
              {formatMonthDay(record.startedAt.slice(0, 10))} {describeAdmin(record.adminNickname)} · {record.endsAt ? `${formatMonthDay(record.endsAt.slice(0, 10))}까지` : '풀 때까지'}
              {record.liftedAt && ` (${formatMonthDay(record.liftedAt.slice(0, 10))}에 끝냄)`}
              <span className={styles.reason}>{record.reason}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}

export default RestrictionPanel
