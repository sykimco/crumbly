/** 관리자가 한 일. 백엔드의 AdminAction과 함께 맞춘다. */
const ACTIONS = {
  CONTENT_HIDDEN: '숨김', CONTENT_RESTORED: '복구',
  REPORT_CHECKING: '신고 확인 중', REPORT_DISMISSED: '신고 문제 없음',
  ADMIN_GRANTED: '관리자 권한 줌', ADMIN_REVOKED: '관리자 권한 뺌',
  USER_RESTRICTED: '이용 제한', USER_RELEASED: '이용 제한 풂',
  BAKERY_ADDED: '빵집 추가', BAKERY_EDITED: '빵집 정보 고침', BAKERY_RESET: '고친 값 지움',
  BAKERY_MERGED: '빵집 합침', BAKERY_KEPT_APART: '다른 가게로 확인',
}

export interface AdminLogEntry {
  logId: number
  /** 탈퇴한 관리자면 null */
  adminNickname: string | null
  action: keyof typeof ACTIONS
  targetType: string
  targetId: number
  /** 그때의 제목이나 이름 */
  targetName: string
  reason: string | null
  /** 관리자끼리만 보는 메모 */
  memo: string | null
  createdAt: string
}

export function describeAction({ action }: AdminLogEntry) {
  return ACTIONS[action]
}

export function describeAdmin(nickname: string | null) {
  return nickname ?? '탈퇴한 관리자'
}
