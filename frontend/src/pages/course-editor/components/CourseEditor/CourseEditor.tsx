import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useBag } from '../../../../features/bakery/bag'
import type { BakerySummary } from '../../../../features/bakery/types'
import { createPlan, updatePlan } from '../../../../features/course/api'
import { TRANSPORT_OPTIONS } from '../../../../features/course/describe'
import ChoiceGrid from '../../../../shared/components/ChoiceGrid/ChoiceGrid'
import Field from '../../../../shared/components/Field/Field'
import PageHeader from '../../../../shared/components/PageHeader/PageHeader'
import TextArea from '../../../../shared/components/TextField/TextArea'
import TextField from '../../../../shared/components/TextField/TextField'
import { BREAD_OPTIONS } from '../../../../shared/lib/bread'
import { useCourseDraft, type CourseDraft } from '../../useCourseDraft'
import BakeryField from '../BakeryField/BakeryField'
import CoursePreview from '../CoursePreview/CoursePreview'
import NearbyBakeries from '../NearbyBakeries/NearbyBakeries'
import TagField from '../TagField/TagField'
import styles from './CourseEditor.module.css'

const MAX_KINDS = 3

interface CourseEditorProps {
  bakeries: BakerySummary[]
  initial: CourseDraft
  /** 고치는 갈 코스. 새로 만들 때는 null */
  planId: number | null
  /** 위쪽 장바구니에서 담아 왔는지. 저장하면 장바구니를 비운다. */
  fromBag: boolean
}

function CourseEditor({ bakeries, initial, planId, fromBag }: CourseEditorProps) {
  const navigate = useNavigate()
  const { clear: clearBag } = useBag()
  const { draft, missing, change, has, add, remove, move } = useCourseDraft(initial)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleSave() {
    const { source, ...content } = draft
    const input = { ...content, title: draft.title.trim(), introduction: draft.introduction.trim(), sourceCourseId: source?.courseId ?? null }
    setSaving(true)
    setFailed(false)
    try {
      const saved = planId === null ? await createPlan(input) : await updatePlan(planId, input)
      if (fromBag) clearBag()
      navigate(`/course/my/${saved.courseId}`)
    } catch {
      setFailed(true)
      setSaving(false)
    }
  }

  return (
    <div className="container">
      <PageHeader
        eyebrow="내 코스"
        title={planId === null ? '코스 만들기' : '코스 바꾸기'}
        description={draft.source ? (
          <>
            {draft.source.authorNickname} 님의{' '}
            <Link className={styles.source} to={`/course/${draft.source.courseId}`}>{draft.source.title}</Link>에서 가져왔어요.
          </>
        ) : '가고 싶은 빵집을 담고 순서를 정하면 끝이에요.'}
      />
      <div className={styles.columns}>
        <div className={styles.fields}>
          <TextField
            label="코스 이름"
            placeholder="예: 원도심 걸어서 두 곳"
            maxLength={30}
            value={draft.title}
            onChange={(event) => change({ title: event.target.value })}
          />
          <Field label="이동수단">
            <ChoiceGrid
              label="이동수단"
              options={TRANSPORT_OPTIONS}
              selected={[draft.transport]}
              max={1}
              onChange={([transport = draft.transport]) => change({ transport })}
            />
          </Field>
          <BakeryField bakeries={bakeries} stops={draft.bakeries} isAdded={has} onAdd={add} onMove={move} onRemove={remove} />
          <TextArea
            label="소개 글"
            note="선택"
            rows={4}
            maxLength={500}
            placeholder="이 코스를 어떻게 돌면 좋은지 적어보세요."
            value={draft.introduction}
            onChange={(event) => change({ introduction: event.target.value })}
          />
          <TagField tags={draft.tags} onChange={(tags) => change({ tags })} />
        </div>

        <aside className={styles.side}>
          <CoursePreview draft={draft} note={missing ?? '저장한 코스는 나만 볼 수 있어요.'} disabled={missing !== null || saving} failed={failed} onSave={handleSave} />
          <NearbyBakeries
            last={draft.bakeries.at(-1) ?? null}
            candidates={bakeries.filter((bakery) => !has(bakery.bakeryId))}
            onAdd={add}
          />
        </aside>
      </div>
    </div>
  )
}

export default CourseEditor
