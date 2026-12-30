import { useState } from 'react'
import { getCourseCounts } from '../../features/course/api'
import type { Transport } from '../../features/course/types'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import { useAsync } from '../../shared/hooks/useAsync'
import TransportCourses from './components/TransportCourses/TransportCourses'
import TransportTiles from './components/TransportTiles/TransportTiles'

function CourseTransportPage() {
  const { data: counts } = useAsync(getCourseCounts)
  const [selected, setSelected] = useState<Transport>('WALK')

  return (
    <div className="container">
      <PageHeader eyebrow="코스" title="이동수단별 코스" description="오늘 어떻게 움직일지에 맞춰 코스를 골라보세요." />
      <TransportTiles counts={counts?.transports ?? null} selected={selected} onSelect={setSelected} />
      <TransportCourses transport={selected} />
    </div>
  )
}

export default CourseTransportPage
