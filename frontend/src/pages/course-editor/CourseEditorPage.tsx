import { useParams, useSearchParams } from 'react-router'
import { getBakeries } from '../../features/bakery/api'
import type { BakerySummary } from '../../features/bakery/types'
import { getMyCourse, getPublicCourse } from '../../features/course/api'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import CourseEditor from './components/CourseEditor/CourseEditor'
import type { CourseDraft } from './useCourseDraft'

/**
 * 주소에 따라 시작 상태가 다르다.
 * - /course/create               빈 상태
 * - /course/create?from=101      다른 사람의 코스를 가져온 상태
 * - /course/create?bakeries=1,2  빵집 찾기에서 담아 온 상태
 * - /course/my/201/edit          갈 코스 고치기
 */
async function loadEditor(planId: string | undefined, search: URLSearchParams, signal: AbortSignal) {
  const bakeries = await getBakeries(signal)
  return { bakeries, initial: await loadDraft(planId, search, bakeries) }
}

async function loadDraft(
  planId: string | undefined, search: URLSearchParams, bakeries: BakerySummary[],
): Promise<CourseDraft> {
  if (planId) {
    const { title, transport, stops, source } = await getMyCourse(Number(planId))
    return { title, transport, bakeries: stops, source }
  }

  const from = search.get('from')
  if (from) {
    const { courseId, title, transport, stops, author } = await getPublicCourse(Number(from))
    return { title, transport, bakeries: stops, source: { courseId, title, authorNickname: author.nickname } }
  }

  const pickedIds = new Set((search.get('bakeries') ?? '').split(',').filter(Boolean).map(Number))
  const picked = [...pickedIds].flatMap((id) => bakeries.find((bakery) => bakery.bakeryId === id) ?? [])
  return { title: '', transport: 'WALK', bakeries: picked, source: null }
}

function CourseEditorPage() {
  const { courseId } = useParams()
  const [search] = useSearchParams()
  const key = `${courseId ?? ''}?${search}`
  const { data, failed } = useAsync((signal) => loadEditor(courseId, search, signal), key)

  if (!data) return <PageStatus failed={failed} failedMessage="코스를 만드는 데 필요한 정보를 불러오지 못했어요." />

  return (
    <CourseEditor
      key={key}
      bakeries={data.bakeries}
      initial={data.initial}
      planId={courseId ? Number(courseId) : null}
    />
  )
}

export default CourseEditorPage
