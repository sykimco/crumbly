import { REGION_LABELS } from '../../shared/lib/region'

/** 앞 두 글자로 줄이면 맞지 않는 시·도 */
const LONG_NAMES: Record<string, string> = {
  충청북도: '충북', 충청남도: '충남', 전라북도: '전북', 전라남도: '전남', 경상북도: '경북', 경상남도: '경남',
  전남광주통합특별시: '전남',
}

/** 주소의 시·도 가운데쯤. 위치를 모르는 빵집을 지도에서 찾기 시작할 곳이다. */
export function guessLocation(address: string) {
  const [region = ''] = address.trim().split(/\s+/)
  return REGION_LABELS[LONG_NAMES[region] ?? region.slice(0, 2)] ?? REGION_LABELS['대전']
}
