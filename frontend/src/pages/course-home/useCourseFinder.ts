import { useSearchParams } from 'react-router'
import { useSession } from '../../features/auth/session'
import { getPublicCourses } from '../../features/course/api'
import type { Course, Transport } from '../../features/course/types'
import { useAsync } from '../../shared/hooks/useAsync'

export type Sort = 'popular' | 'taken' | 'recent'

/** 고른 조건을 주소에 두어, 링크를 보내면 같은 목록이 열린다. */
export function useCourseFinder() {
  const { profile } = useSession()
  const [params, setParams] = useSearchParams()
  const region = params.get('region') ?? ''
  const transport = (params.get('transport') ?? '') as Transport | ''
  const minutes = params.get('minutes') ?? ''
  const sort = (params.get('sort') ?? 'popular') as Sort

  const { data, failed } = useAsync(
    (signal) => getPublicCourses({ region: region || undefined, transport: transport || undefined }, signal),
    `${profile?.id}/${region}/${transport}`,
  )

  function change(name: 'region' | 'transport' | 'minutes' | 'sort', value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next, { replace: true })
  }

  return {
    region,
    transport,
    minutes,
    sort,
    failed,
    courses: data && sortCourses(data.filter((course) => !minutes || course.estimatedMinutes <= Number(minutes)), sort),
    change,
    reset: () => setParams({}, { replace: true }),
  }
}

/** 서버가 최신순으로 주므로 최신순은 받은 그대로 쓴다. */
function sortCourses(courses: Course[], sort: Sort) {
  if (sort === 'popular') return courses.toSorted((a, b) => b.likeCount - a.likeCount)
  if (sort === 'taken') return courses.toSorted((a, b) => b.takenCount - a.takenCount)
  return courses
}
