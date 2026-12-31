import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'
import type { LeaveGuard } from '../../useLeaveGuard'

/** 쓰던 것을 두고 나가려고 할 때 묻는다. */
function LeaveDialog({ guard }: { guard: LeaveGuard }) {
  if (!guard.asking) return null
  return (
    <ConfirmDialog
      title="글 작성을 그만두시겠습니까?"
      message="이 화면을 나가면 쓰던 내용이 사라져요."
      confirmLabel="확인"
      onConfirm={async () => guard.confirm()}
      onClose={guard.cancel}
    />
  )
}

export default LeaveDialog
