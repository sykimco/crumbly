import { useState } from 'react'
import Badge from '../../../../shared/components/Badge/Badge'
import Button from '../../../../shared/components/Button/Button'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { useDebounced } from '../../../../shared/hooks/useDebounced'
import { formatDateTime } from '../../../../shared/lib/date'
import { editBakery, getBakery, resetBakery, searchBakeries, type AdminBakery } from '../../api'
import BakeryForm from '../BakeryForm/BakeryForm'
import styles from './BakeryEditor.module.css'

const FIELDS = { name: '이름', address: '주소', phoneNumber: '전화번호', location: '위치', closed: '영업 상태' }

/** 고칠 빵집을 찾아 고른 뒤 정보를 고친다. */
function BakeryEditor() {
  const [keyword, setKeyword] = useState('')
  const [bakeryId, setBakeryId] = useState<number | null>(null)
  const searched = useDebounced(keyword.trim())
  const { data: found, failed } = useAsync(
    async (signal) => (searched ? searchBakeries(searched, signal) : []), searched,
  )

  return (
    <>
      <div className={styles.search}>
        <SearchField
          label="고칠 빵집 찾기"
          placeholder="빵집 이름이나 주소"
          value={keyword}
          onChange={(next) => { setKeyword(next); setBakeryId(null) }}
        />
      </div>
      {bakeryId !== null ? <SelectedBakery key={bakeryId} bakeryId={bakeryId} onClose={() => setBakeryId(null)} /> : (
        <>
          {failed && <p className="error-text" role="alert">빵집을 찾지 못했어요. 다시 입력해주세요.</p>}
          {!searched && <EmptyState look="plain" message="틀린 정보를 고칠 빵집을 찾아주세요." />}
          {searched && found?.length === 0 && <EmptyState look="plain" message="찾는 빵집이 없어요." />}
          <ul className={styles.results}>
            {found?.map((bakery) => (
              <li key={bakery.bakeryId}>
                <button type="button" className={styles.result} onClick={() => setBakeryId(bakery.bakeryId)}>
                  <span><strong className={styles.name}>{bakery.name}</strong><span className="muted">{bakery.address}</span></span>
                  {bakery.closed && <Badge>문 닫음</Badge>}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}

function SelectedBakery({ bakeryId, onClose }: { bakeryId: number; onClose: () => void }) {
  const { data: bakery, failed, setData } = useAsync((signal) => getBakery(bakeryId, signal), String(bakeryId))
  const [saved, setSaved] = useState(false)
  const [resetFailed, setResetFailed] = useState(false)

  if (!bakery) return <PageStatus failed={failed} failedMessage="빵집을 불러오지 못했어요." />

  async function handleReset() {
    setResetFailed(false)
    try {
      setData(await resetBakery(bakeryId))
    } catch {
      setResetFailed(true)
    }
  }

  return (
    <section className={styles.selected} aria-label={bakery.name}>
      <div className={styles.heading}>
        <h2 className={styles.title}>{bakery.name}</h2>
        <Button variant="text" onClick={onClose}>다른 빵집 고르기</Button>
      </div>
      <CorrectionNote bakery={bakery} />
      <BakeryForm
        initial={bakery}
        submitLabel="저장하기"
        onSubmit={async (input) => {
          setSaved(false)
          setData(await editBakery(bakeryId, input))
          setSaved(true)
        }}
        extraAction={bakery.correctedFields.length > 0 && (
          <Button variant="secondary" onClick={handleReset}>직접 고친 값 지우기</Button>
        )}
      />
      {saved && <p className={styles.saved} role="status">저장했어요. 지도와 빵집 화면에 바로 보여요.</p>}
      {resetFailed && <p className="error-text" role="alert">지우지 못했어요. 다시 눌러주세요.</p>}
    </section>
  )
}

function CorrectionNote({ bakery }: { bakery: AdminBakery }) {
  if (bakery.correctedFields.length === 0) {
    return <p className="muted">모두 공공데이터 값이에요. 고친 값은 다음 수집 때 덮어쓰지 않아요.</p>
  }
  return (
    <p className="muted">
      직접 고친 값: {bakery.correctedFields.map((field) => FIELDS[field]).join(', ')}
      {bakery.correctedAt && ` (${formatDateTime(bakery.correctedAt)}${bakery.correctedBy ? ` ${bakery.correctedBy}` : ''})`}.
      {' '}지우면 다음 수집 때 공공데이터 값으로 돌아가요.
    </p>
  )
}

export default BakeryEditor
