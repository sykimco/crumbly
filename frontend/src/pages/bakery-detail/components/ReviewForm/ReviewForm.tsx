import { useState } from 'react'
import type { ReviewInput } from '../../../../features/bakery/types'
import ChoiceGrid from '../../../../shared/components/ChoiceGrid/ChoiceGrid'
import Composer from '../../../../shared/components/Composer/Composer'
import Field from '../../../../shared/components/Field/Field'
import TraitPicker from '../../../../shared/components/TraitPicker/TraitPicker'
import { BREAD_OPTIONS } from '../../../../shared/lib/bread'
import { MAX_TRAITS, REVIEW_GROUPS } from '../../../../shared/lib/trait'
import RatingInput from '../RatingInput/RatingInput'
import styles from './ReviewForm.module.css'

type Picks = Omit<ReviewInput, 'text'>

/** 별점 0은 아직 고르지 않았다는 뜻이다. */
const EMPTY: Picks = { rating: 0, kind: null, traits: [] }

/** 별점과 글은 꼭 적고, 빵 종류와 특징은 골라도 되고 안 골라도 된다. */
function ReviewForm({ onSubmit }: { onSubmit: (input: ReviewInput) => Promise<boolean> }) {
  const [picks, setPicks] = useState(EMPTY)
  const change = (next: Partial<Picks>) => setPicks((current) => ({ ...current, ...next }))

  async function handleSubmit(text: string) {
    const saved = await onSubmit({ ...picks, text })
    if (saved) setPicks(EMPTY)
    return saved
  }

  return (
    <Composer label="리뷰 쓰기" placeholder="어떤 빵이 맛있었는지 알려주세요." ready={picks.rating > 0} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <RatingInput value={picks.rating} onChange={(rating) => change({ rating })} />
        <Field label="어떤 빵을 먹었나요?" note="선택">
          <ChoiceGrid
            label="먹은 빵 종류"
            options={BREAD_OPTIONS}
            selected={picks.kind ? [picks.kind] : []}
            max={1}
            onChange={([kind = null]) => change({ kind })}
          />
        </Field>
        <Field label="어땠나요?" note={`${picks.traits.length} / ${MAX_TRAITS} · 선택`}>
          <TraitPicker
            groups={REVIEW_GROUPS}
            selected={picks.traits}
            onChange={(traits) => change({ traits })}
            note="먹어본 사람이 고른 정보예요. 알레르기가 있으면 가게에 꼭 확인하세요."
          />
        </Field>
      </div>
    </Composer>
  )
}

export default ReviewForm
