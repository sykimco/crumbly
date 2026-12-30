import { useState } from 'react'
import { useAsync } from '../../shared/hooks/useAsync'
import { getFavoriteBakeries, setFavoriteBakery } from './api'
import type { BakerySummary } from './types'

const NONE: BakerySummary[] = []

/** 찜한 빵집을 불러오고 바꾼다. 로그인하지 않았으면 비어 있다. */
export function useFavoriteBakeries(signedIn: boolean) {
  const { data, loading, failed, setData } = useAsync(
    (signal) => signedIn ? getFavoriteBakeries(signal) : Promise.resolve(NONE),
    String(signedIn),
  )
  const [saveFailed, setSaveFailed] = useState(false)
  const favorites = data ?? NONE
  const isFavorite = (bakeryId: number) => favorites.some((bakery) => bakery.bakeryId === bakeryId)

  async function toggleFavorite(bakeryId: number) {
    setSaveFailed(false)
    try {
      await setFavoriteBakery(bakeryId, !isFavorite(bakeryId))
      setData(await getFavoriteBakeries())
    } catch {
      setSaveFailed(true)
    }
  }

  return { favorites, loading, failed, saveFailed, isFavorite, toggleFavorite }
}
