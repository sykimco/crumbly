import resetIcon from '../../../../assets/icons/reset.svg'
import { TRANSPORT_OPTIONS } from '../../../../features/course/describe'
import ChipGroup from '../../../../shared/components/ChipGroup/ChipGroup'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { BREAD_OPTIONS } from '../../../../shared/lib/bread'
import { DISTRICTS } from '../../../../shared/lib/district'
import { NO_FILTER, type CourseFilterValue } from '../../filterCourses'
import styles from './CourseFilter.module.css'

const DISTRICT_TAGS = withAll('#전체', DISTRICTS.map((name) => ({ value: name, label: name })))
const KIND_OPTIONS = withAll('#모든 빵', BREAD_OPTIONS)
const MODE_OPTIONS = withAll('#모든 이동수단', TRANSPORT_OPTIONS)

interface CourseFilterProps {
  filter: CourseFilterValue
  onChange: (filter: CourseFilterValue) => void
}

function CourseFilter({ filter, onChange }: CourseFilterProps) {
  const change = (next: Partial<CourseFilterValue>) => onChange({ ...filter, ...next })
  return (
    <aside className={styles.filter} aria-label="코스 거르기">
      <div className={styles.reset}>
        <IconButton icon={resetIcon} label="조건 지우기" onClick={() => onChange(NO_FILTER)} />
      </div>
      <div className={styles.group}>
        <ChipGroup label="동네" look="quiet" options={DISTRICT_TAGS} selected={filter.district} onSelect={(district) => change({ district })} />
      </div>
      <div className={styles.group}>
        <ChipGroup label="빵 종류" look="quiet" options={KIND_OPTIONS} selected={filter.kind} onSelect={(kind) => change({ kind })} />
      </div>
      <div className={styles.group}>
        <ChipGroup label="이동수단" look="quiet" options={MODE_OPTIONS} selected={filter.transport} onSelect={(transport) => change({ transport })} />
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
