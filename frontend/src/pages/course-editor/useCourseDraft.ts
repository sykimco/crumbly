import { useState } from 'react'
import type { Course, CourseBakery, Transport } from '../../features/course/types'

export interface CourseDraft {
  title: string
  transport: Transport
  bakeries: CourseBakery[]
  source: Course['source']
}

/** 만들고 있는 코스의 상태와 바꾸는 방법. 화면 모양은 모른다. */
export function useCourseDraft(initial: CourseDraft) {
  const [draft, setDraft] = useState(initial)

  function setBakeries(change: (bakeries: CourseBakery[]) => CourseBakery[]) {
    setDraft((current) => ({ ...current, bakeries: change(current.bakeries) }))
  }

  return {
    draft,
    missing: findMissing(draft),
    has: (bakeryId: number) => draft.bakeries.some((bakery) => bakery.bakeryId === bakeryId),
    setTitle: (title: string) => setDraft((current) => ({ ...current, title })),
    setTransport: (transport: Transport) => setDraft((current) => ({ ...current, transport })),
    add: (bakery: CourseBakery) => setBakeries((bakeries) =>
      bakeries.some((item) => item.bakeryId === bakery.bakeryId) ? bakeries : [...bakeries, bakery]),
    remove: (bakeryId: number) => setBakeries((bakeries) => bakeries.filter((item) => item.bakeryId !== bakeryId)),
    move: (from: number, to: number) => setBakeries((bakeries) => {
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
