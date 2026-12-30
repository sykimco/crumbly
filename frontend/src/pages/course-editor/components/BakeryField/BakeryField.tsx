import { useId, useState, type ReactNode } from 'react'
import { filterBakeries } from '../../../../features/bakery/filterBakeries'
import type { BakerySummary } from '../../../../features/bakery/types'
import type { CourseBakery } from '../../../../features/course/types'
import Field from '../../../../shared/components/Field/Field'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import SearchResults from '../SearchResults/SearchResults'

interface BakeryFieldProps {
  /** 고를 수 있는 모든 빵집 */
  bakeries: BakerySummary[]
  count: number
  isAdded: (bakeryId: number) => boolean
  onAdd: (bakery: CourseBakery) => void
  /** 담은 빵집의 순서 */
  children: ReactNode
}

/** 빵집을 검색해서 담는다. */
function BakeryField({ bakeries, count, isAdded, onAdd, children }: BakeryFieldProps) {
  const id = useId()
  const [keyword, setKeyword] = useState('')

  return (
    <Field label="빵집" note={`${count}곳`} htmlFor={id}>
      <SearchField id={id} label="추가할 빵집 검색" placeholder="빵집, 빵, 동네 이름으로 찾아서 추가" value={keyword} onChange={setKeyword} />
      {keyword.trim() && <SearchResults results={filterBakeries(bakeries, { keyword })} isAdded={isAdded} onAdd={onAdd} />}
      {children}
    </Field>
  )
}

export default BakeryField
