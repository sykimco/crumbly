import { useState } from 'react'
import type { Course, CourseBakery, CourseContent, Transport } from '../../features/course/types'

/** 담은 빵집. transportToNext가 null이면 대표 이동수단을 따라간다. */
export interface DraftStop extends CourseBakery {
  transportToNext: Transport | null
}

export interface CourseDraft extends CourseContent {
  stops: DraftStop[]
  source: Course['source']
  isPublic: boolean
}

export const EMPTY_DRAFT: CourseDraft = {
  title: '', transport: 'WALK', introduction: '', content: null, coverImageId: null, tags: [], stops: [], source: null, isPublic: true,
}

/** 만들고 있는 코스의 상태와 바꾸는 방법. 화면 모양은 모른다. */
export function useCourseDraft(initial: CourseDraft) {
  const [draft, setDraft] = useState(initial)

  function change(next: Partial<CourseDraft>) {
    setDraft((current) => ({ ...current, ...next }))
  }

  function changeStops(update: (stops: DraftStop[]) => DraftStop[]) {
    setDraft((current) => ({ ...current, stops: update(current.stops) }))
  }

  return {
    draft,
    changed: draft !== initial,
    missing: findMissing(draft),
    change,
    has: (bakeryId: number) => draft.stops.some((stop) => stop.bakeryId === bakeryId),
    add: (bakery: CourseBakery) => changeStops((stops) =>
      stops.some((stop) => stop.bakeryId === bakery.bakeryId) ? stops : [...stops, { ...bakery, transportToNext: null }]),
    remove: (bakeryId: number) => changeStops((stops) => stops.filter((stop) => stop.bakeryId !== bakeryId)),
    move: (from: number, to: number) => changeStops((stops) => {
      if (to < 0 || to >= stops.length) return stops
      const next = [...stops]
      next.splice(to, 0, ...next.splice(from, 1))
      return next
    }),
    /** 대표 이동수단과 같은 것을 고르면, 나중에 대표를 바꿀 때 함께 바뀌도록 null로 둔다. */
    setLeg: (bakeryId: number, transport: Transport) => setDraft((current) => ({
      ...current,
      stops: current.stops.map((stop) => stop.bakeryId === bakeryId
        ? { ...stop, transportToNext: transport === current.transport ? null : transport }
        : stop),
    })),
  }
}

/** 저장하려면 더 필요한 것. 다 채웠으면 null */
function findMissing({ title, stops }: CourseDraft) {
  if (stops.length === 0) return '빵집을 추가하면 등록할 수 있어요.'
  if (!title.trim()) return '코스 이름을 적으면 등록할 수 있어요.'
  return null
}
