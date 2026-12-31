import { useState } from 'react'
import { useSession } from '../../../../features/auth/session'
import MemberCell from '../../../../features/user/components/MemberCell/MemberCell'
import Button from '../../../../shared/components/Button/Button'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'
import DataTable from '../../../../shared/components/DataTable/DataTable'
import { formatMonthDay } from '../../../../shared/lib/date'
import { revokeAdmin, type AdminMember } from '../../api'

const COLUMNS = [
  { label: '이름', width: '44%' }, { label: '권한을 받은 날', width: '32%' }, { hiddenLabel: '권한 빼기', width: '24%' },
]

interface AdminTableProps {
  admins: AdminMember[]
  onChanged: () => Promise<void>
}

function AdminTable({ admins, onChanged }: AdminTableProps) {
  const { profile } = useSession()
  const [removing, setRemoving] = useState<AdminMember | null>(null)

  return (
    <>
      <DataTable label="관리자" columns={COLUMNS}>
        {admins.map((admin) => (
          <tr key={admin.member.userId}>
            <td><MemberCell member={admin.member} note={admin.email ?? undefined} /></td>
            <td className="muted">
              {formatMonthDay(admin.grantedAt.slice(0, 10))}
              {admin.listed ? ' · 환경변수로 정함' : admin.grantedBy && ` · ${admin.grantedBy} 님이 추가`}
            </td>
            <td>
              {admin.member.userId === profile?.id
                ? <span className="muted">내 권한은 내가 뺄 수 없어요</span>
                : admin.listed
                  ? <span className="muted">환경변수에서 빼야 해요</span>
                  : <Button variant="secondary" onClick={() => setRemoving(admin)}>권한 빼기</Button>}
            </td>
          </tr>
        ))}
      </DataTable>
      {removing && (
        <ConfirmDialog
          title={`${removing.member.nickname} 님의 관리자 권한을 뺄까요?`}
          message="바로 관리자 페이지를 쓸 수 없게 돼요. 지금까지 처리한 기록은 남아요."
          confirmLabel="권한 빼기"
          onConfirm={async () => {
            await revokeAdmin(removing.member.userId)
            await onChanged()
            setRemoving(null)
          }}
          onClose={() => setRemoving(null)}
        />
      )}
    </>
  )
}

export default AdminTable
