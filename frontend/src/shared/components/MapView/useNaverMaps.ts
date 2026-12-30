import { useSyncExternalStore } from 'react'

type Status = 'loading' | 'ready' | 'failed'

declare global {
  interface Window {
    onNaverMapsReady?: () => void
    navermap_authFailure?: () => void
  }
}

let status: Status = 'loading'
let started = false
const listeners = new Set<() => void>()

/** 네이버 지도 스크립트를 처음 쓸 때 한 번만 불러오고, 지금 상태를 알려준다. */
export function useNaverMaps() {
  return useSyncExternalStore(subscribe, () => status)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  start()
  return () => listeners.delete(listener)
}

function start() {
  if (started) return
  started = true

  const key = import.meta.env.VITE_NAVER_MAP_KEY
  if (!key) {
    console.error('VITE_NAVER_MAP_KEY가 없어 지도를 불러오지 않습니다.')
    setStatus('failed')
    return
  }

  window.onNaverMapsReady = () => setStatus('ready')
  // 키나 등록한 주소가 맞지 않으면 네이버가 이 함수를 부른다. 지도가 뜬 뒤에 불릴 수도 있다.
  window.navermap_authFailure = () => setStatus('failed')

  const script = document.createElement('script')
  script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(key)}&callback=onNaverMapsReady`
  script.async = true
  script.onerror = () => setStatus('failed')
  document.head.append(script)
}

function setStatus(next: Status) {
  if (status === 'failed') return
  status = next
  listeners.forEach((listener) => listener())
}
