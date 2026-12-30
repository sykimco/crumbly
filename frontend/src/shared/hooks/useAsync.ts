import { useEffect, useEffectEvent, useState } from 'react'

interface Loaded<T> {
  key: string
  data: T | null
  failed: boolean
}

/**
 * 화면에 필요한 데이터를 불러온다. key가 바뀌면 다시 불러오고, 이전 요청의 결과는 버린다.
 * setData는 좋아요처럼 서버 응답을 받은 뒤 화면 값만 바꿀 때 쓴다.
 */
export function useAsync<T>(load: (signal: AbortSignal) => Promise<T>, key = '') {
  const [loaded, setLoaded] = useState<Loaded<T> | null>(null)
  const runLoad = useEffectEvent(load)

  useEffect(() => {
    const controller = new AbortController()

    runLoad(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setLoaded({ key, data, failed: false })
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoaded({ key, data: null, failed: true })
      })

    return () => controller.abort()
  }, [key])

  const current = loaded?.key === key ? loaded : null

  return {
    data: current?.data ?? null,
    loading: current === null,
    failed: current?.failed ?? false,
    setData: (data: T) => setLoaded({ key, data, failed: false }),
  }
}
