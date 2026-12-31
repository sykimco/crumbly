import { useState, type ReactNode } from 'react'
import { useAsync } from '../../shared/hooks/useAsync'
import { useRequireLogin } from '../auth/loginPrompt'
import { useSession } from '../auth/session'
import ReportDialog from './components/ReportDialog/ReportDialog'
import { contentKey } from './describe'
import { ReportContext, type ReportTarget } from './report'
import { getMyReports, sendReport } from './reportApi'

/** 내가 신고한 글을 기억하고, 어느 화면에서나 같은 신고 창을 띄운다. */
function ReportProvider({ children }: { children: ReactNode }) {
  const { profile } = useSession()
  const requireLogin = useRequireLogin()
  // 받지 못해도 신고는 할 수 있다. 서버가 같은 글을 한 번만 받는다.
  const { data, setData } = useAsync(
    async (signal) => new Set(profile ? (await getMyReports(signal)).map(contentKey) : []), String(profile?.id),
  )
  const [target, setTarget] = useState<ReportTarget | null>(null)

  return (
    <ReportContext
      value={{
        isReported: (ref) => data?.has(contentKey(ref)) ?? false,
        open: (next) => { if (requireLogin('신고하려면 로그인이 필요해요.')) setTarget(next) },
      }}
    >
      {children}
      {target && (
        <ReportDialog
          target={target}
          onSubmit={async (reason, detail) => {
            await sendReport({ type: target.type, id: target.id, reason, detail })
            setData(new Set(data).add(contentKey(target)))
          }}
          onClose={() => setTarget(null)}
        />
      )}
    </ReportContext>
  )
}

export default ReportProvider
