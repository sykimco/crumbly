import { useParams, useSearchParams } from 'react-router'
import { getBakeryDetail } from '../../features/bakery/api'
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
 * - /course/my/201/edit          내 코스 고치기
 */
async function loadDraft(planId: string | undefined, search: URLSearchParams): Promise<CourseDraft> {
  if (planId) {
    const course = await getMyCourse(Number(planId))
    return toDraft(course, course.source)
  }

  const from = search.get('from')
  if (from) {
    const course = await getPublicCourse(Number(from))
    const { courseId, title, author } = course
    // 글과 사진은 그 사람의 것이라 동선만 가져온다.
    return { ...toDraft(course, { courseId, title, authorNickname: author.nickname }), introduction: '', content: null, coverImageId: null }
  }

  const pickedIds = new Set((search.get('bakeries') ?? '').split(',').filter(Boolean).map(Number))
  const picked = await Promise.all([...pickedIds].map((id) => getBakeryDetail(id)))
  return { ...EMPTY_DRAFT, stops: picked.map((bakery) => ({ ...bakery, transportToNext: null })) }
}

function toDraft({ title, transport, introduction, content, coverImageId, tags, stops, isPublic }: Course, source: Course['source']): CourseDraft {
  return {
    title, transport, introduction, content, coverImageId, tags, source, isPublic,
    stops: stops.map((stop) => ({
      ...stop, transportToNext: stop.transportToNext === transport ? null : stop.transportToNext,
    })),
  }
}

function CourseEditorPage() {
  const { courseId } = useParams()
  const [search] = useSearchParams()
  const key = `${courseId ?? ''}?${search}`
  const { data: initial, failed } = useAsync(() => loadDraft(courseId, search), key)

  if (!initial) return <PageStatus failed={failed} failedMessage="코스를 만드는 데 필요한 정보를 불러오지 못했어요." />

  return (
    <CourseEditor
      key={key}
      initial={initial}
      planId={courseId ? Number(courseId) : null}
      fromBag={search.has('bakeries')}
    />
  )
}

export default CourseEditorPage
