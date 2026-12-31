import { useId, useState } from 'react'
import Button from '../../../../shared/components/Button/Button'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'
import { keepBakeriesApart, mergeBakeries, type DuplicatePair } from '../../api'
import styles from './DuplicateCard.module.css'

const CLUES = {
  SAME_BUILDING: '같은 건물에 있고 이름이 비슷해요.',
  SAME_NAME_NEARBY: '이름이 같고 60m 안에 있어요.',
}

interface DuplicateCardProps {
  pair: DuplicatePair
  onDone: (message: string) => Promise<void>
}

/** 같은 가게로 보이는 두 곳. 남길 쪽을 고르면 나머지의 리뷰와 코스를 옮긴다. */
function DuplicateCard({ pair, onDone }: DuplicateCardProps) {
  const { candidates, clue } = pair
  const name = useId()
  // 기록이 많은 쪽을 먼저 골라 둔다.
  const [first, second] = candidates
  const records = (index: number) => candidates[index].reviewCount + candidates[index].courseCount
  const [keepId, setKeepId] = useState(records(1) > records(0) ? second.bakeryId : first.bakeryId)
  const [merging, setMerging] = useState(false)
  const [failed, setFailed] = useState(false)
  const [kept, removed] = keepId === first.bakeryId ? [first, second] : [second, first]

  async function handleApart() {
    setFailed(false)
    try {
      await keepBakeriesApart(first.bakeryId, second.bakeryId)
      await onDone(`${first.name}, ${second.name}: 서로 다른 가게로 기억했어요.`)
    } catch {
      setFailed(true)
    }
  }

  return (
    <section className={styles.card} aria-label={`${first.name}, ${second.name}`}>
      <p className="muted">{CLUES[clue]} 남길 곳을 골라주세요.</p>
      <div className={styles.candidates}>
        {candidates.map((bakery) => (
          <label key={bakery.bakeryId} className={styles.candidate}>
            <span className={styles.top}>
              <input
                type="radio"
                name={name}
                className={styles.radio}
                checked={bakery.bakeryId === keepId}
                onChange={() => setKeepId(bakery.bakeryId)}
              />
              <strong className={styles.name}>{bakery.name}</strong>
            </span>
            <span>{bakery.address}</span>
            <span>{bakery.phoneNumber ?? '전화번호 없음'}</span>
            <span>리뷰 {bakery.reviewCount}개 · 코스 {bakery.courseCount}개에 들어 있음</span>
            {bakery.publicDataId && <span className={styles.number}>관리번호 {bakery.publicDataId}</span>}
          </label>
        ))}
      </div>
      <div className={styles.actions}>
        {failed && <span className="error-text" role="alert">처리하지 못했어요. 다시 눌러주세요.</span>}
        <Button variant="secondary" onClick={handleApart}>서로 다른 가게예요</Button>
        <Button onClick={() => setMerging(true)}>하나로 합치기</Button>
      </div>
      {merging && (
        <ConfirmDialog
          title="하나로 합칠까요?"
          message={`${removed.name}의 리뷰 ${removed.reviewCount}개와 코스 ${removed.courseCount}개를 ${kept.name}에 옮겨요. 되돌릴 수 없어요.`}
          confirmLabel="합치기"
          onConfirm={async () => {
            const complete = await mergeBakeries(kept.bakeryId, removed.bakeryId)
            await onDone(complete
              ? `${kept.name}에 합쳤어요.`
              : `${kept.name}에 합쳤어요. 같은 사람이 두 곳에 남긴 기록은 옮길 수 없어서 ${removed.name}을(를) 문 닫음으로 바꿨어요.`)
          }}
          onClose={() => setMerging(false)}
        />
      )}
    </section>
  )
}

export default DuplicateCard
