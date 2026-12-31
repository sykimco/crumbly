import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../shared/hooks/useAsync'
import styles from './AdminMembersPage.module.css'
import { getAdminLogs, getAdmins } from './api'
import AdminAdder from './components/AdminAdder/AdminAdder'
import AdminTable from './components/AdminTable/AdminTable'
import LogTable from './components/LogTable/LogTable'

async function loadPage(signal?: AbortSignal) {
  const [admins, logs] = await Promise.all([getAdmins(signal), getAdminLogs(signal)])
  return { admins, logs }
}

function AdminMembersPage() {
  const { data, failed, setData } = useAsync(loadPage)
  const reload = async () => setData(await loadPage())

  return (
    <>
      <PageHeader
        title="관리자 권한"
        description="관리자만 이 페이지에 들어오고 관리 기능을 쓸 수 있어요. 나머지는 모두 일반 사용자예요."
      />
      {data ? (
        <div className={styles.sections}>
          <section>
            <SectionTitle count={data.admins.length}>관리자</SectionTitle>
            <AdminTable admins={data.admins} onChanged={reload} />
            <AdminAdder admins={data.admins} onChanged={reload} />
          </section>
          <section>
            <SectionTitle>최근 관리자 활동</SectionTitle>
            <LogTable logs={data.logs} />
          </section>
        </div>
      ) : <PageStatus failed={failed} failedMessage="관리자 목록을 불러오지 못했어요." />}
    </>
  )
}

export default AdminMembersPage
