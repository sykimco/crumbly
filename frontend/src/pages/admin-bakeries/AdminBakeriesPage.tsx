import { useSearchParams } from 'react-router'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import Tabs from '../../shared/components/Tabs/Tabs'
import styles from './AdminBakeriesPage.module.css'
import BakeryEditor from './components/BakeryEditor/BakeryEditor'
import DuplicateList from './components/DuplicateList/DuplicateList'
import SyncResult from './components/SyncResult/SyncResult'

const TABS = [
  { value: 'sync', label: '수집 결과' }, { value: 'duplicates', label: '중복 의심' }, { value: 'edit', label: '정보 수정' },
] as const
type Tab = (typeof TABS)[number]['value']

function AdminBakeriesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tab: Tab = TABS.find(({ value }) => value === searchParams.get('tab'))?.value ?? 'sync'

  return (
    <>
      <PageHeader title="빵집 데이터" description="공공데이터에서 매일 04:30에 전국의 영업 중인 빵집을 받아와요." />
      <div className={styles.tabs}>
        <Tabs label="빵집 데이터" options={[...TABS]} selected={tab} onSelect={(next) => setSearchParams({ tab: next }, { replace: true })} />
      </div>
      {tab === 'sync' && <SyncResult />}
      {tab === 'duplicates' && <DuplicateList />}
      {tab === 'edit' && <BakeryEditor />}
    </>
  )
}

export default AdminBakeriesPage
