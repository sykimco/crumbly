import { useState } from 'react'
import type { Course, CourseBakery, CourseContent } from '../../features/course/types'

export interface CourseDraft extends CourseContent {
  bakeries: CourseBakery[]
  source: Course['source']
}

export const EMPTY_DRAFT: CourseDraft = {
  title: '', transport: 'WALK', introduction: '', kinds: [], tags: [], bakeries: [], source: null,
}

/** 만들고 있는 코스의 상태와 바꾸는 방법. 화면 모양은 모른다. */
export function useCourseDraft(initial: CourseDraft) {
  const [draft, setDraft] = useState(initial)

  function change(next: Partial<CourseContent>) {
    setDraft((current) => ({ ...current, ...next }))
  }

  function changeBakeries(update: (bakeries: CourseBakery[]) => CourseBakery[]) {
    setDraft((current) => ({ ...current, bakeries: update(current.bakeries) }))
  }

  return {
    draft,
    missing: findMissing(draft),
    change,
    has: (bakeryId: number) => draft.bakeries.some((bakery) => bakery.bakeryId === bakeryId),
    add: (bakery: CourseBakery) => changeBakeries((bakeries) =>
      bakeries.some((item) => item.bakeryId === bakery.bakeryId) ? bakeries : [...bakeries, bakery]),
    remove: (bakeryId: number) => changeBakeries((bakeries) => bakeries.filter((item) => item.bakeryId !== bakeryId)),
    move: (from: number, to: number) => changeBakeries((bakeries) => {
      if (to < 0 || to >= bakeries.length) return bakeries
      const next = [...bakeries]
      next.splice(to, 0, ...next.splice(from, 1))
      return next
    }),
  }
}

/** 저장하려면 더 필요한 것. 다 채웠으면 null */
function findMissing({ title, bakeries }: CourseDraft) {
  if (bakeries.length === 0) return '빵집을 추가하면 저장할 수 있어요.'
  if (!title.trim()) return '코스 이름을 적으면 저장할 수 있어요.'
  return null
}
