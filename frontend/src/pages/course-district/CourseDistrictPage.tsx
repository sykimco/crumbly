import { useState } from 'react'
import { getCourseCounts } from '../../features/course/api'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import { useAsync } from '../../shared/hooks/useAsync'
import { DISTRICTS } from '../../shared/lib/district'
import DistrictCourses from './components/DistrictCourses/DistrictCourses'
import DistrictTiles from './components/DistrictTiles/DistrictTiles'

function CourseDistrictPage() {
  const { data: counts } = useAsync(getCourseCounts)
  /** 고른 동네. null이면 모든 동네 */
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="container">
      <PageHeader eyebrow="코스" title="동네별 코스" description="가고 싶은 동네를 고르면 그 동네의 코스만 모아 보여줘요." />
      <DistrictTiles
        tiles={[
          { district: null, count: counts?.total },
          ...DISTRICTS.map((district) => ({ district, count: counts && (counts.districts[district] ?? 0) })),
        ]}
        selected={selected}
        onSelect={setSelected}
      />
      <DistrictCourses district={selected} />
    </div>
  )
}

export default CourseDistrictPage
