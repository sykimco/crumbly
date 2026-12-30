import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import type { BakerySummary } from '../../../../features/bakery/types'
import { createPlan, updatePlan } from '../../../../features/course/api'
import { toMapPoints, TRANSPORT_LABELS, TRANSPORTS } from '../../../../features/course/describe'
import Button from '../../../../shared/components/Button/Button'
import Chip from '../../../../shared/components/Chip/Chip'
import MapView from '../../../../shared/components/MapView/MapView'
import { useCourseDraft, type CourseDraft } from '../../useCourseDraft'
import BakerySearch from '../BakerySearch/BakerySearch'
import NearbyBakeries from '../NearbyBakeries/NearbyBakeries'
import StopEditor from '../StopEditor/StopEditor'
import styles from './CourseEditor.module.css'

interface CourseEditorProps {
  bakeries: BakerySummary[]
  initial: CourseDraft
  /** 고치는 갈 코스. 새로 만들 때는 null */
  planId: number | null
}

function CourseEditor({ bakeries, initial, planId }: CourseEditorProps) {
  const navigate = useNavigate()
  const { draft, missing, has, setTitle, setTransport, add, remove, move } = useCourseDraft(initial)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleSave() {
    const input = {
      title: draft.title.trim(),
      transport: draft.transport,
      bakeries: draft.bakeries,
      sourceCourseId: draft.source?.courseId ?? null,
    }

    setSaving(true)
    setFailed(false)
    try {
      const saved = planId === null ? await createPlan(input) : await updatePlan(planId, input)
      navigate(`/course/my/${saved.courseId}`)
    } catch {
      setFailed(true)
      setSaving(false)
    }
  }

  return (
    <div className={`container ${styles.editor}`}>
      <section className={styles.main} aria-label="코스 내용">
        <h1 className="sr-only">{planId === null ? '코스 만들기' : '코스 바꾸기'}</h1>
        <input
          className={styles.title}
          aria-label="코스 이름"
          placeholder="코스 이름을 지어주세요"
          maxLength={50}
          value={draft.title}
          onChange={(event) => setTitle(event.target.value)}
        />
        {draft.source && (
          <p className="muted">
            {draft.source.authorNickname} 님의{' '}
            <Link className={styles.source} to={`/course/${draft.source.courseId}`}>{draft.source.title}</Link>에서 가져왔어요
          </p>
        )}

        <div className={styles.transports} role="group" aria-label="이동수단">
          {TRANSPORTS.map((transport) => (
            <Chip key={transport} selected={draft.transport === transport} onClick={() => setTransport(transport)}>
              {TRANSPORT_LABELS[transport]}
            </Chip>
          ))}
        </div>

        <BakerySearch bakeries={bakeries} isAdded={has} onAdd={add} />
        <StopEditor bakeries={draft.bakeries} onMove={move} onRemove={remove} />

        <div className={styles.save}>
          <Button size="large" disabled={missing !== null || saving} onClick={handleSave}>코스 저장</Button>
          <p className="muted">{missing ?? '나만 볼 수 있게 저장돼요.'}</p>
        </div>
        {failed && <p className={styles.error} role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
      </section>

      <aside className={styles.side}>
        <MapView label="코스 지도" points={toMapPoints(draft.bakeries)} route="dashed" />
        <NearbyBakeries
          last={draft.bakeries.at(-1) ?? null}
          candidates={bakeries.filter((bakery) => !has(bakery.bakeryId))}
          onAdd={add}
        />
      </aside>
    </div>
  )
}

export default CourseEditor
