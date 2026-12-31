import { useState } from 'react'

export const MAX_LINKS = 5

/** 글에 붙일 수 있는 내 코스 */
export interface CourseChoice {
  courseId: number
  title: string
}

/** 글에 붙인 링크와 코스 */
export function useAttachments(initial?: { links: string[]; course: CourseChoice | null }) {
  const [links, setLinks] = useState(initial?.links ?? [])
  const [course, setCourse] = useState<CourseChoice | null>(initial?.course ?? null)

  return {
    links,
    course,
    empty: links.length === 0 && course === null,
    changed: links.join() !== (initial?.links ?? []).join() || course?.courseId !== initial?.course?.courseId,
    addLink: (link: string) => setLinks(links.includes(link) ? links : [...links, link].slice(0, MAX_LINKS)),
    removeLink: (link: string) => setLinks(links.filter((item) => item !== link)),
    setCourse,
  }
}

export type Attachments = ReturnType<typeof useAttachments>
