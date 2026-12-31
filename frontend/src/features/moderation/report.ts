import { createContext, useContext } from 'react'
import type { ContentRef } from './types'

/** 신고할 글. subject는 무엇을 신고하는지 확인하도록 창에 보여준다. */
export interface ReportTarget extends ContentRef {
  subject: { author: string; text: string }
}

export interface Reporting {
  isReported: (ref: ContentRef) => boolean
  /** 신고 창을 연다. 로그인하지 않았으면 로그인 창을 띄운다. */
  open: (target: ReportTarget) => void
}

export const ReportContext = createContext<Reporting | null>(null)

export function useReporting() {
  const reporting = useContext(ReportContext)
  if (!reporting) throw new Error('useReporting은 ReportProvider 안에서 사용해야 합니다.')
  return reporting
}
