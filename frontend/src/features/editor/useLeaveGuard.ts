import { useEffect, useRef } from 'react'
import { useBlocker } from 'react-router'

/** 쓰던 것이 있으면 다른 화면으로 가거나 창을 닫기 전에 붙잡는다. */
export function useLeaveGuard(changed: boolean) {
  const allowed = useRef(false)
  const blocker = useBlocker(() => changed && !allowed.current)

  useEffect(() => {
    if (!changed) return
    function warn(event: BeforeUnloadEvent) {
      if (!allowed.current) event.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [changed])

  return {
    asking: blocker.state === 'blocked',
    confirm: () => blocker.proceed?.(),
    cancel: () => blocker.reset?.(),
    /** 저장한 뒤에는 묻지 않고 보낸다. 저장하지 못했으면 guard로 되돌린다. */
    allow: () => { allowed.current = true },
    guard: () => { allowed.current = false },
  }
}

export type LeaveGuard = ReturnType<typeof useLeaveGuard>
