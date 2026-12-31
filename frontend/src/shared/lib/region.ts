/** 시·도와, 전국 지도에서 이름표를 놓을 자리. 모두 그 시·도의 땅 위이며, 겹치면 지도가 화면에서 조금 밀어낸다. */
export const REGION_LABELS: Record<string, { latitude: number; longitude: number }> = {
  서울: { latitude: 37.5665, longitude: 126.99 },
  경기: { latitude: 37.29, longitude: 127.25 },
  인천: { latitude: 37.46, longitude: 126.67 },
  강원: { latitude: 37.75, longitude: 128.3 },
  대전: { latitude: 36.34, longitude: 127.41 },
  세종: { latitude: 36.58, longitude: 127.28 },
  충북: { latitude: 36.8, longitude: 127.72 },
  충남: { latitude: 36.5, longitude: 126.8 },
  부산: { latitude: 35.19, longitude: 129.06 },
  대구: { latitude: 35.87, longitude: 128.58 },
  울산: { latitude: 35.54, longitude: 129.27 },
  경북: { latitude: 36.4, longitude: 128.75 },
  경남: { latitude: 35.35, longitude: 128.3 },
  광주: { latitude: 35.16, longitude: 126.85 },
  전북: { latitude: 35.75, longitude: 127.15 },
  전남: { latitude: 34.86, longitude: 126.95 },
  제주: { latitude: 33.38, longitude: 126.55 },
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
