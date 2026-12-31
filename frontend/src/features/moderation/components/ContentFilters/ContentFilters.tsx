import ChipGroup from '../../../../shared/components/ChipGroup/ChipGroup'
import SortButtons from '../../../../shared/components/SortButtons/SortButtons'
import type { ContentState, ContentType } from '../../types'
import styles from './ContentFilters.module.css'

const STATES: { value: ContentState | ''; label: string }[] = [
  { value: '', label: '전체' }, { value: 'VISIBLE', label: '공개' },
  { value: 'HIDDEN', label: '숨김' }, { value: 'REPORTED', label: '신고 있음' },
]

interface ContentFiltersProps {
  kinds: { label: string; types: ContentType[] }[]
  types: ContentType[]
  onTypesChange: (types: ContentType[]) => void
  state: ContentState | ''
  onStateChange: (state: ContentState | '') => void
}

function ContentFilters({ kinds, types, onTypesChange, state, onStateChange }: ContentFiltersProps) {
  return (
    <div className={styles.filters}>
      <ChipGroup
        label="종류"
        options={kinds.map((kind) => ({ value: kind.types.join(), label: kind.label }))}
        selected={types.join()}
        onSelect={(value) => onTypesChange(value.split(',') as ContentType[])}
      />
      <SortButtons label="상태" options={STATES} selected={state} onSelect={onStateChange} />
    </div>
  )
}

export default ContentFilters
