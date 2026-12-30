import BakeryRow from '../../../../features/bakery/components/BakeryRow/BakeryRow'
import { useFavoriteBakeries } from '../../../../features/bakery/useFavoriteBakeries'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import styles from './FavoriteSection.module.css'

/** 별을 눌러 찜한 가게. 로그인한 사람만 마이페이지를 열 수 있다. */
function FavoriteSection() {
  const { favorites, loading, failed, saveFailed, isFavorite, toggleFavorite } = useFavoriteBakeries(true)
  const empty = !loading && !failed && favorites.length === 0

  return (
    <section className={styles.section} aria-labelledby="favorites-title">
      <h2 id="favorites-title" className="section-title">찜한 가게 {favorites.length > 0 && favorites.length}</h2>
      {failed && <p className={styles.message} role="alert">찜한 가게를 불러오지 못했어요.</p>}
      {saveFailed && <p className={styles.message} role="alert">찜을 바꾸지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}
      {empty && (
        <>
          <p className={styles.message}>아직 찜한 가게가 없어요. 가고 싶은 빵집의 별을 눌러 모아보세요.</p>
          <ButtonLink variant="secondary" className={styles.link} to="/bakery-explore">빵집 찾기</ButtonLink>
        </>
      )}
      <div className={styles.list}>
        {favorites.map((bakery) => (
          <BakeryRow
            key={bakery.bakeryId}
            bakery={bakery}
            favorite={isFavorite(bakery.bakeryId)}
            onToggleFavorite={() => void toggleFavorite(bakery.bakeryId)}
          />
        ))}
      </div>
    </section>
  )
}

export default FavoriteSection
