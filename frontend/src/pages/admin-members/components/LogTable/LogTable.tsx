import Badge from '../../../../shared/components/Badge/Badge'
import DataTable from '../../../../shared/components/DataTable/DataTable'
import { describeAction, describeAdmin, type AdminLogEntry } from '../../../../shared/lib/adminLog'
import { formatDateTime } from '../../../../shared/lib/date'

const COLUMNS = [
  { label: '시각', width: '18%' }, { label: '관리자', width: '16%' }, { label: '한 일', width: '20%' }, { label: '대상', width: '46%' },
]

/** 관리자가 언제 무엇을 했는지. 최근 것부터 보여준다. */
function LogTable({ logs }: { logs: AdminLogEntry[] }) {
  return (
    <DataTable label="관리자 활동" columns={COLUMNS} empty={logs.length === 0 && '아직 기록이 없어요.'}>
      {logs.map((log) => (
        <tr key={log.logId}>
          <td className="muted">{formatDateTime(log.createdAt)}</td>
          <td>{describeAdmin(log.adminNickname)}</td>
          <td><Badge tone={log.action === 'CONTENT_HIDDEN' || log.action === 'USER_RESTRICTED' ? 'dark' : 'soft'}>{describeAction(log)}</Badge></td>
          <td>
            <strong>{log.targetName}</strong>
            {(log.reason || log.memo) && <p className="muted">{[log.reason, log.memo && `메모: ${log.memo}`].filter(Boolean).join(' · ')}</p>}
          </td>
        </tr>
      ))}
    </DataTable>
  )
}

export default LogTable
