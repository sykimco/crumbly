/** 시·도와, 전국 지도에서 이름표를 놓을 자리. 가까운 시·도끼리 겹치지 않게 실제 위치에서 조금 옮겼다. */
export const REGION_LABELS: Record<string, { latitude: number; longitude: number }> = {
  서울: { latitude: 37.72, longitude: 127.0 },
  경기: { latitude: 37.2, longitude: 127.45 },
  인천: { latitude: 37.45, longitude: 126.1 },
  강원: { latitude: 37.75, longitude: 128.4 },
  대전: { latitude: 36.22, longitude: 127.65 },
  세종: { latitude: 36.72, longitude: 127.05 },
  충북: { latitude: 36.85, longitude: 127.95 },
  충남: { latitude: 36.4, longitude: 126.45 },
  부산: { latitude: 35.1, longitude: 129.25 },
  대구: { latitude: 35.85, longitude: 128.55 },
  울산: { latitude: 35.6, longitude: 129.5 },
  경북: { latitude: 36.45, longitude: 128.95 },
  경남: { latitude: 35.3, longitude: 128.2 },
  광주: { latitude: 35.2, longitude: 126.6 },
  전북: { latitude: 35.75, longitude: 127.1 },
  전남: { latitude: 34.75, longitude: 127.0 },
  제주: { latitude: 33.4, longitude: 126.55 },
}

export const REGIONS = Object.keys(REGION_LABELS)

/** 빈 값은 전국을 뜻한다. */
export const REGION_OPTIONS = [{ value: '', label: '전국' }, ...REGIONS.map((name) => ({ value: name, label: name }))]

export interface Place {
  /** 시·도. 예: '대전' */
  region: string
  /** 시·군·구. 예: '중구'. 세종처럼 나누지 않는 곳은 빈 값 */
  district: string
}

/** 예: "대전 중구". 중구처럼 여러 도시에 있는 이름이 많아 시·도를 함께 적는다. */
export function formatPlace({ region, district }: Place) {
  return [region, district].filter(Boolean).join(' ')
}
