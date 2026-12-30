import { useParams, useSearchParams } from 'react-router'
import { getBakeries } from '../../features/bakery/api'
import type { BakerySummary } from '../../features/bakery/types'
import { getMyCourse, getPublicCourse } from '../../features/course/api'
import type { Course } from '../../features/course/types'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import CourseEditor from './components/CourseEditor/CourseEditor'
import { EMPTY_DRAFT, type CourseDraft } from './useCourseDraft'

/**
 * 주소에 따라 시작 상태가 다르다.
 * - /course/create               빈 상태
 * - /course/create?from=101      다른 사람의 코스를 가져온 상태
 * - /course/create?bakeries=1,2  장바구니에서 담아 온 상태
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
    const course = await getMyCourse(Number(planId))
    return toDraft(course, course.source)
  }

  const from = search.get('from')
  if (from) {
    const course = await getPublicCourse(Number(from))
    const { courseId, title, author } = course
    // 소개 글은 다녀온 사람의 말이라 가져오지 않는다.
    return { ...toDraft(course, { courseId, title, authorNickname: author.nickname }), introduction: '' }
  }

  const pickedIds = new Set((search.get('bakeries') ?? '').split(',').filter(Boolean).map(Number))
  const picked = [...pickedIds].flatMap((id) => bakeries.find((bakery) => bakery.bakeryId === id) ?? [])
  return { ...EMPTY_DRAFT, stops: picked.map((bakery) => ({ ...bakery, transportToNext: null })) }
}

function toDraft({ title, transport, introduction, tags, stops }: Course, source: Course['source']): CourseDraft {
  return {
    title, transport, introduction, tags, source,
    stops: stops.map((stop) => ({
      ...stop, transportToNext: stop.transportToNext === transport ? null : stop.transportToNext,
    })),
  }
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
      fromBag={search.has('bakeries')}
    />
  )
}

export default CourseEditorPage
