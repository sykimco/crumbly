import { useState } from 'react'
import { useNavigate } from 'react-router'
import { saveVisit } from '../../../../features/course/api'
import CourseActionsMenu from '../../../../features/course/components/CourseActionsMenu/CourseActionsMenu'
import type { Course } from '../../../../features/course/types'
import PageHeader from '../../../../shared/components/PageHeader/PageHeader'
import TextField from '../../../../shared/components/TextField/TextField'
import { today } from '../../../../shared/lib/date'
import { useVisitRecord } from '../../useVisitRecord'
import PublishPanel from '../PublishPanel/PublishPanel'
import StopRecordCard from '../StopRecordCard/StopRecordCard'
import styles from './RecordForm.module.css'

function RecordForm({ course }: { course: Course }) {
  const navigate = useNavigate()
  const {
    record, publicBlocker, canSave,
    setVisitedOn,
    setPublic, setTipPublic,
    updateStop, skipStop,
  } = useVisitRecord(course)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleSave() {
    setSaving(true)
    setFailed(false)
    try {
      await saveVisit(course.courseId, record)
      navigate('/mypage?courses=visited')
    } catch {
      setFailed(true)
      setSaving(false)
    }
  }

  return (
    <div className="container">
      <PageHeader eyebrow="내 코스" title="빵지순례, 어땠어요?" description="기억나는 것만 적어도 충분해요." action={course.visitedOn && <CourseActionsMenu course={course} />} />
      <div className={styles.columns}>
        <section className={styles.main} aria-label="다녀온 기록">
          <div className={styles.date}>
            <TextField
              label="다녀온 날"
              type="date"
              max={today()}
              value={record.visitedOn}
              onChange={(event) => setVisitedOn(event.target.value)}
            />
          </div>
          <ol className={styles.stops}>
            {record.stops.map((stop, index) => (
              <StopRecordCard
                key={stop.bakeryId}
                order={index + 1}
                stop={stop}
                onChange={(change) => updateStop(stop.bakeryId, change)}
                onSkip={() => skipStop(stop.bakeryId)}
              />
            ))}
          </ol>
        </section>
        <PublishPanel
          course={{ ...course, ...record }}
          publicBlocker={publicBlocker}
          canSave={canSave && !saving}
          failed={failed}
          onTipPublicChange={setTipPublic}
          onPublicChange={setPublic}
          onSave={handleSave}
        />
      </div>
    </div>
  )
}

export default RecordForm
