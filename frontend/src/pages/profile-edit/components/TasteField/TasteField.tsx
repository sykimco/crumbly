import Field from '../../../../shared/components/Field/Field'
import TagInput from '../../../../shared/components/TagInput/TagInput'
import TraitPicker from '../../../../shared/components/TraitPicker/TraitPicker'
import { MAX_TRAITS, TASTE_GROUPS } from '../../../../shared/lib/trait'

interface TasteFieldProps {
  traits: string[]
  onChange: (traits: string[]) => void
}

const PRESETS = TASTE_GROUPS.flatMap((group) => group.traits)

/** 취향 태그를 고르거나 직접 적는다. 둘을 합쳐 다섯 개까지다. */
function TasteField({ traits, onChange }: TasteFieldProps) {
  return (
    <Field label="취향 태그" note={`${traits.length} / ${MAX_TRAITS} · 선택`}>
      <TraitPicker
        groups={TASTE_GROUPS}
        selected={traits}
        onChange={onChange}
        note="다른 사람에게도 보여요. 알리고 싶지 않으면 고르지 않아도 돼요."
      >
        <TagInput
          label="취향 태그 직접 추가"
          tags={traits.filter((trait) => !PRESETS.includes(trait))}
          full={traits.length >= MAX_TRAITS}
          placeholder="예: 빵지순례왕"
          onAdd={(trait) => { if (!traits.includes(trait)) onChange([...traits, trait]) }}
          onRemove={(trait) => onChange(traits.filter((item) => item !== trait))}
        />
      </TraitPicker>
    </Field>
  )
}

export default TasteField
