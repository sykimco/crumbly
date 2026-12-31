import { useState } from 'react'
import Badge from '../../../../shared/components/Badge/Badge'
import Button from '../../../../shared/components/Button/Button'
import DataTable from '../../../../shared/components/DataTable/DataTable'
import Modal from '../../../../shared/components/Modal/Modal'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import Pagination from '../../../../shared/components/Pagination/Pagination'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { addSkippedBakery, getSkippedBakeries, type SkippedBakery } from '../../api'
import BakeryForm from '../BakeryForm/BakeryForm'
import styles from './SkippedTable.module.css'

const COLUMNS = [
  { label: '이름', width: '28%' }, { label: '받은 주소', width: '38%' }, { label: '이유', width: '16%' }, { hiddenLabel: '직접 채우기', width: '18%' },
]
const REASONS = { NO_NAME: '이름 없음', NO_ADDRESS: '주소 없음', NO_LOCATION: '좌표 없음' }

/** 공공데이터에 빈 곳이 있어 저장하지 못한 빵집. 직접 채우면 지도에 나온다. */
function SkippedTable() {
  const [page, setPage] = useState(0)
  const { data, failed, setData } = useAsync((signal) => getSkippedBakeries(page, signal), String(page))
  const [filling, setFilling] = useState<SkippedBakery | null>(null)

  return (
    <section>
      <SectionTitle count={data?.total}>저장하지 못한 빵집</SectionTitle>
      <p className="muted">이름, 주소, 좌표 가운데 빠진 것이 있어서 지도에 놓을 수 없어요.</p>
      {data ? (
        <>
          <DataTable label="저장하지 못한 빵집" columns={COLUMNS} empty={data.items.length === 0 && '모두 저장했어요.'}>
            {data.items.map((bakery) => (
              <tr key={bakery.publicDataId}>
                <td><strong>{bakery.name || '적혀 있지 않음'}</strong></td>
                <td className="muted">{bakery.address || '적혀 있지 않음'}</td>
                <td><Badge tone="wash">{REASONS[bakery.reason]}</Badge></td>
                <td><Button variant="secondary" onClick={() => setFilling(bakery)}>직접 채우기</Button></td>
              </tr>
            ))}
          </DataTable>
          <Pagination {...data} onChange={setPage} />
        </>
      ) : <PageStatus failed={failed} failedMessage="목록을 불러오지 못했어요." />}
      {filling && (
        <Modal label="빵집 정보 채우기" size="large" onClose={() => setFilling(null)}>
          <div className={styles.dialog}>
            <h2 className={styles.title}>{filling.name || '이름 없는 빵집'} 정보 채우기</h2>
            <BakeryForm
              initial={{ ...filling, phoneNumber: null, closed: false }}
              submitLabel="빵집 추가하기"
              onSubmit={async (input) => {
                await addSkippedBakery(filling.publicDataId, input)
                setData(await getSkippedBakeries(page))
                setFilling(null)
              }}
            />
          </div>
        </Modal>
      )}
    </section>
  )
}

export default SkippedTable
