import BakeryCard from '../../../../features/bakery/components/BakeryCard/BakeryCard'
import type { BakerySummary } from '../../../../features/bakery/types'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import styles from './FavoriteList.module.css'

interface FavoriteListProps {
  favorites: BakerySummary[]
  loading: boolean
  failed: boolean
  saveFailed: boolean
  isFavorite: (bakeryId: number) => boolean
  toggleFavorite: (bakeryId: number) => Promise<void>
}

/** 별을 눌러 찜한 가게 */
function FavoriteList({ favorites, loading, failed, saveFailed, isFavorite, toggleFavorite }: FavoriteListProps) {
  return (
    <div className={styles.section}>
      {failed && <p className="error-text" role="alert">찜한 가게를 불러오지 못했어요.</p>}
      {saveFailed && <p className="error-text" role="alert">찜을 바꾸지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}
      {!loading && !failed && favorites.length === 0 && (
        <EmptyState
          message="아직 찜한 가게가 없어요. 별을 눌러 모아보세요."
          action={<ButtonLink to="/bakery-explore">지도에서 찾기</ButtonLink>}
        />
      )}
      <ul className={styles.grid}>
        {favorites.map((bakery) => (
          <li key={bakery.bakeryId}>
            <BakeryCard
              bakery={bakery}
              favorite={isFavorite(bakery.bakeryId)}
              onToggleFavorite={() => void toggleFavorite(bakery.bakeryId)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FavoriteList
