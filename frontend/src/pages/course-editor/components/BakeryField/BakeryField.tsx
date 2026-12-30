import { useId, useState } from 'react'
import { filterBakeries } from '../../../../features/bakery/filterBakeries'
import type { BakerySummary } from '../../../../features/bakery/types'
import type { CourseBakery } from '../../../../features/course/types'
import Field from '../../../../shared/components/Field/Field'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import SearchResults from '../SearchResults/SearchResults'
import StopEditor from '../StopEditor/StopEditor'

interface BakeryFieldProps {
  /** 고를 수 있는 모든 빵집 */
  bakeries: BakerySummary[]
  /** 담은 빵집. 방문 순서다. */
  stops: CourseBakery[]
  isAdded: (bakeryId: number) => boolean
  onAdd: (bakery: CourseBakery) => void
  onMove: (from: number, to: number) => void
  onRemove: (bakeryId: number) => void
}

/** 빵집을 검색해서 담고 순서를 정한다. */
function BakeryField({ bakeries, stops, isAdded, onAdd, onMove, onRemove }: BakeryFieldProps) {
  const id = useId()
  const [keyword, setKeyword] = useState('')

  return (
    <Field label="빵집" note={`${stops.length}곳`} htmlFor={id}>
      <SearchField id={id} label="추가할 빵집 검색" placeholder="빵집, 빵, 동네 이름으로 찾아서 추가" value={keyword} onChange={setKeyword} />
      {keyword.trim() && <SearchResults results={filterBakeries(bakeries, { keyword })} isAdded={isAdded} onAdd={onAdd} />}
      <StopEditor stops={stops} onMove={onMove} onRemove={onRemove} />
    </Field>
  )
}

export default BakeryField
