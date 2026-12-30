import resetIcon from '../../../../assets/icons/reset.svg'
import { TRANSPORT_OPTIONS } from '../../../../features/course/describe'
import type { CourseFilter as Filter } from '../../../../features/course/types'
import ChipGroup from '../../../../shared/components/ChipGroup/ChipGroup'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { DISTRICTS } from '../../../../shared/lib/district'
import styles from './CourseFilter.module.css'

const DISTRICT_TAGS = withAll('#전체', DISTRICTS.map((name) => ({ value: name, label: name })))
const MODE_OPTIONS = withAll('#모든 이동수단', TRANSPORT_OPTIONS)

interface CourseFilterProps {
  filter: Filter
  onChange: (filter: Filter) => void
}

function CourseFilter({ filter, onChange }: CourseFilterProps) {
  const change = (next: Filter) => onChange({ ...filter, ...next })
  return (
    <aside className={styles.filter} aria-label="코스 거르기">
      <div className={styles.reset}>
        <IconButton icon={resetIcon} label="조건 지우기" onClick={() => onChange({})} />
      </div>
      <div className={styles.group}>
        <ChipGroup label="동네" look="quiet" options={DISTRICT_TAGS} selected={filter.district ?? ''} onSelect={(district) => change({ district: district || undefined })} />
      </div>
      <div className={styles.group}>
        <ChipGroup label="이동수단" look="quiet" options={MODE_OPTIONS} selected={filter.transport ?? ''} onSelect={(transport) => change({ transport: transport || undefined })} />
      </div>
    </aside>
  )
}

function withAll<T extends string>(allLabel: string, options: { value: T; label: string }[]) {
  return [
    { value: '' as T | '', label: allLabel },
    ...options.map(({ value, label }) => ({ value, label: `#${label}` })),
  ]
}

export default CourseFilter
