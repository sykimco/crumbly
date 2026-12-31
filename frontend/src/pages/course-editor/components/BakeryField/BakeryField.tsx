import { useId, useState, type ReactNode } from 'react'
import { getBakeries } from '../../../../features/bakery/api'
import type { CourseBakery } from '../../../../features/course/types'
import Field from '../../../../shared/components/Field/Field'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { useDebounced } from '../../../../shared/hooks/useDebounced'
import SearchResults from '../SearchResults/SearchResults'

interface BakeryFieldProps {
  count: number
  isAdded: (bakeryId: number) => boolean
  onAdd: (bakery: CourseBakery) => void
  /** 담은 빵집의 순서 */
  children: ReactNode
}

/** 빵집을 검색해서 담는다. */
function BakeryField({ count, isAdded, onAdd, children }: BakeryFieldProps) {
  const id = useId()
  const [keyword, setKeyword] = useState('')
  const word = useDebounced(keyword.trim())
  const { data: results, failed } = useAsync(async (signal) => word ? getBakeries({ keyword: word }, signal) : null, word)

  return (
    <Field label="빵집" note={`${count}곳`} htmlFor={id}>
      <SearchField id={id} label="추가할 빵집 검색" placeholder="빵집이나 지역 이름으로 찾아서 추가" value={keyword} onChange={setKeyword} />
      {failed && <p className="error-text" role="alert">빵집을 찾지 못했어요. 다시 검색해주세요.</p>}
      {results && <SearchResults results={results} isAdded={isAdded} onAdd={onAdd} />}
      {children}
    </Field>
  )
}

export default BakeryField
