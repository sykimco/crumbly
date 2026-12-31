import type { Editor } from '@tiptap/react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useBag } from '../../../../features/bakery/bag'
import { createPlan, updatePlan } from '../../../../features/course/api'
import CourseSource from '../../../../features/course/components/CourseSource/CourseSource'
import { describePlan, TRANSPORT_OPTIONS } from '../../../../features/course/describe'
import CoverField from '../../../../features/editor/components/CoverField/CoverField'
import EditorBar from '../../../../features/editor/components/EditorBar/EditorBar'
import LeaveDialog from '../../../../features/editor/components/LeaveDialog/LeaveDialog'
import StoryField from '../../../../features/editor/components/StoryField/StoryField'
import TitleField from '../../../../features/editor/components/TitleField/TitleField'
import { useLeaveGuard } from '../../../../features/editor/useLeaveGuard'
import { MAX_LENGTH, useStory, useStoryEditor } from '../../../../features/editor/useStoryEditor'
import ChoiceGrid from '../../../../shared/components/ChoiceGrid/ChoiceGrid'
import Field from '../../../../shared/components/Field/Field'
import { useCourseDraft, type CourseDraft } from '../../useCourseDraft'
import { useEstimate } from '../../useEstimate'
import BakeryField from '../BakeryField/BakeryField'
import CoursePreview from '../CoursePreview/CoursePreview'
import NearbyBakeries from '../NearbyBakeries/NearbyBakeries'
import PublishDialog from '../PublishDialog/PublishDialog'
import StopEditor from '../StopEditor/StopEditor'
import TagField from '../TagField/TagField'
import styles from './CourseEditor.module.css'

interface CourseEditorProps {
  initial: CourseDraft
  /** 고치는 코스. 새로 만들 때는 null */
  planId: number | null
  /** 위쪽 장바구니에서 담아 왔는지. 저장하면 장바구니를 비운다. */
  fromBag: boolean
}

/** 코스 이름, 동선, 글, 대표 사진을 한 화면에서 위에서부터 채운다. */
function CourseEditor(props: CourseEditorProps) {
  const { introduction, content } = props.initial
  const editor = useStoryEditor(
    { text: introduction, content }, '이 코스는 어땠나요? 어디서 무엇을 먹었는지, 어떻게 돌면 좋은지 사진과 함께 적어보세요.')
  return editor && <CourseForm editor={editor} {...props} />
}

function CourseForm({ editor, initial, planId, fromBag }: CourseEditorProps & { editor: Editor }) {
  const navigate = useNavigate()
  const { clear: clearBag } = useBag()
  const { draft, changed, missing, change, has, add, remove, move, setLeg } = useCourseDraft(initial)
  const estimate = useEstimate(draft.transport, draft.stops)
  const story = useStory(editor, initial.coverImageId)
  const guard = useLeaveGuard(changed || story.changed)
  /** 등록하기를 눌러 공개 범위를 고르고 있는지 */
  const [choosing, setChoosing] = useState(false)
  const submitLabel = planId === null ? '등록하기' : '저장하기'
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleSave(isPublic: boolean) {
    const { source, stops, ...plan } = draft
    const { text, content, coverImageId } = story.read()
    const input = {
      ...plan,
      title: draft.title.trim(),
      introduction: text,
      content: story.blank ? null : content,
      coverImageId,
      stops: stops.map(({ bakeryId, transportToNext }) => ({ bakeryId, transportToNext })),
      sourceCourseId: source?.courseId ?? null,
      isPublic,
    }
    setSaving(true)
    setFailed(false)
    try {
      const saved = planId === null ? await createPlan(input) : await updatePlan(planId, input)
      if (fromBag) clearBag()
      guard.allow()
      navigate(saved.isPublic ? `/course/${saved.courseId}` : `/course/my/${saved.courseId}`)
    } catch {
      setFailed(true)
      setSaving(false)
    }
  }

  return (
    <>
      <div className={styles.page}>
        <h1 className="sr-only">{planId === null ? '코스 만들기' : '코스 수정'}</h1>
        <div>
          <TitleField label="코스 이름" value={draft.title} maxLength={30} onChange={(title) => change({ title })} />
          {draft.source && <CourseSource source={draft.source} />}
        </div>

        <div className={styles.columns}>
          <div className={styles.fields}>
            <Field label="대표 이동수단">
              <ChoiceGrid
                label="대표 이동수단"
                options={TRANSPORT_OPTIONS}
                selected={[draft.transport]}
                max={1}
                onChange={([transport = draft.transport]) => change({ transport })}
              />
            </Field>
            <BakeryField count={draft.stops.length} isAdded={has} onAdd={add}>
              <StopEditor
                stops={draft.stops}
                transport={draft.transport}
                travelMinutes={estimate?.travelMinutes ?? []}
                onMove={move}
                onRemove={remove}
                onLegChange={setLeg}
              />
            </BakeryField>
            <NearbyBakeries last={draft.stops.at(-1) ?? null} isAdded={has} onAdd={add} />

            <section aria-labelledby="story-title">
              <div className={styles.storyTop}>
                <h2 id="story-title" className={styles.storyTitle}>코스 이야기</h2>
                <span className={styles.count}>{story.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()}</span>
              </div>
              <StoryField editor={editor} story={story} />
            </section>

            <CoverField
              imageId={story.coverImageId}
              hint="코스 찾기 목록의 카드에 나와요. 등록하지 않으면 식빵 그림이 나와요."
              onSelect={story.changeCover}
              onRemove={story.removeCover}
            />
            <TagField tags={draft.tags} onChange={(tags) => change({ tags })} />
          </div>

          <aside className={styles.side}>
            <CoursePreview draft={draft} totalMinutes={estimate?.totalMinutes ?? null} />
          </aside>
        </div>
      </div>

      <EditorBar
        story={story}
        title={draft.title}
        heading={planId === null ? '코스 만들기' : '코스 수정'}
        summary={missing ?? (estimate ? describePlan({ ...draft, estimatedMinutes: estimate.totalMinutes }) : '시간을 계산하고 있어요…')}
        submitLabel={submitLabel}
        disabled={missing !== null}
        onSubmit={() => setChoosing(true)}
        onCancel={() => navigate(planId === null ? '/' : `/course/my/${planId}`)}
      />
      {choosing && (
        <PublishDialog
          submitLabel={submitLabel}
          initialPublic={draft.isPublic}
          canPublish={draft.stops.length >= 2}
          saving={saving}
          failed={failed}
          onSubmit={handleSave}
          onClose={() => { setChoosing(false); setFailed(false) }}
        />
      )}
      <LeaveDialog guard={guard} />
    </>
  )
}

export default CourseEditor
