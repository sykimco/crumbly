import { useState } from 'react'
import { MAX_SHOP_POINTS, SHOP_POINT_OPTIONS } from '../../../../features/bakery/shopPoints'
import type { ReviewInput } from '../../../../features/bakery/types'
import ChoiceGrid from '../../../../shared/components/ChoiceGrid/ChoiceGrid'
import Composer from '../../../../shared/components/Composer/Composer'
import Field from '../../../../shared/components/Field/Field'
import TraitPicker from '../../../../shared/components/TraitPicker/TraitPicker'
import { BREAD_OPTIONS } from '../../../../shared/lib/bread'
import { MAX_TRAITS, REVIEW_GROUPS } from '../../../../shared/lib/trait'
import WaitField from '../../../../shared/components/WaitField/WaitField'
import RatingInput from '../RatingInput/RatingInput'
import styles from './ReviewForm.module.css'

type Picks = Omit<ReviewInput, 'text'>

const EMPTY: Omit<Picks, 'rating'> = { kinds: [], traits: [], shopPoints: [], waitMinutes: null }

interface ReviewFormProps {
  /** 이미 쓴 리뷰를 고칠 때의 원래 리뷰 */
  initial?: ReviewInput
  /** 새로 쓸 때 먼저 누른 별점 */
  startRating?: number
  onCancel?: () => void
  /** 저장했으면 true */
  onSubmit: (input: ReviewInput) => Promise<boolean>
}

/** 별점과 글은 꼭 적고, 나머지는 골라도 되고 안 골라도 된다. */
function ReviewForm({ initial, startRating = 0, onCancel, onSubmit }: ReviewFormProps) {
  const [picks, setPicks] = useState<Picks>(() => {
    if (!initial) return { ...EMPTY, rating: startRating }
    const { rating, kinds, traits, shopPoints, waitMinutes } = initial
    return { rating, kinds, traits, shopPoints, waitMinutes }
  })
  const change = (next: Partial<Picks>) => setPicks((current) => ({ ...current, ...next }))

  return (
    <Composer
      label={initial ? '리뷰 수정' : '리뷰 쓰기'}
      placeholder="어떤 빵이 맛있었는지 알려주세요."
      initialText={initial?.text}
      submitLabel={initial ? '저장' : '등록'}
      ready={picks.rating > 0}
      onCancel={onCancel}
      onSubmit={(text) => onSubmit({ ...picks, text })}
    >
      <div className={styles.fields}>
        <RatingInput value={picks.rating} onChange={(rating) => change({ rating })} />
        <WaitField value={picks.waitMinutes} onChange={(waitMinutes) => change({ waitMinutes })} />
        <Field label="어떤 빵을 먹었나요?" note="여러 개 고를 수 있어요 · 선택">
          <ChoiceGrid
            label="먹은 빵 종류"
            options={BREAD_OPTIONS}
            selected={picks.kinds}
            max={BREAD_OPTIONS.length}
            onChange={(kinds) => change({ kinds })}
          />
        </Field>
        <Field label="빵은 어땠나요?" note={`${picks.traits.length} / ${MAX_TRAITS} · 선택`}>
          <TraitPicker
            groups={REVIEW_GROUPS}
            selected={picks.traits}
            onChange={(traits) => change({ traits })}
            note="먹어본 사람이 고른 정보예요. 알레르기가 있으면 가게에 꼭 확인하세요."
          />
        </Field>
        <Field label="가게는 어땠나요?" note={`${picks.shopPoints.length} / ${MAX_SHOP_POINTS} · 선택`}>
          <ChoiceGrid
            label="가게의 좋은 점"
            options={SHOP_POINT_OPTIONS}
            selected={picks.shopPoints}
            max={MAX_SHOP_POINTS}
            onChange={(shopPoints) => change({ shopPoints })}
          />
        </Field>
      </div>
    </Composer>
  )
}

export default ReviewForm
