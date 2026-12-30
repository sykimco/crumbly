import type { ReactNode } from 'react'
import { toggleValue } from '../../lib/toggle'
import type { TraitGroup } from '../../lib/trait'
import { MAX_TRAITS } from '../../lib/trait'
import Chip from '../Chip/Chip'
import styles from './TraitPicker.module.css'

interface TraitPickerProps {
  groups: TraitGroup[]
  selected: string[]
  onChange: (selected: string[]) => void
  /** 재료·식이 태그 아래에 적을 안내 */
  note: string
  /** 마지막 줄에 덧붙일 내용. 예: 직접 추가 */
  children?: ReactNode
}

/** 맛, 식감처럼 묶어 놓은 태그를 여러 개 고른다. */
function TraitPicker({ groups, selected, onChange, note, children }: TraitPickerProps) {
  return (
    <div className={styles.picker}>
      {groups.map(({ label, traits, needsNote }) => (
        <TraitRow key={label} label={label}>
          <div className={styles.chips}>
            {traits.map((trait) => {
              const active = selected.includes(trait)
              return (
                <Chip
                  key={trait}
                  selected={active}
                  disabled={!active && selected.length >= MAX_TRAITS}
                  onClick={() => onChange(toggleValue(selected, trait, MAX_TRAITS))}
                >
                  #{trait}
                </Chip>
              )
            })}
          </div>
          {needsNote && <p className={styles.note}>{note}</p>}
        </TraitRow>
      ))}
      {children && <TraitRow label="직접 추가">{children}</TraitRow>}
    </div>
  )
}

function TraitRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.row} role="group" aria-label={label}>
      <span className={styles.label}>{label}</span>
      <div className={styles.content}>{children}</div>
    </div>
  )
}

export default TraitPicker
