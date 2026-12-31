import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { useSession } from '../../../../features/auth/session'
import BakeryActions from '../../../../features/bakery/components/BakeryActions/BakeryActions'
import BakeryInfo from '../../../../features/bakery/components/BakeryInfo/BakeryInfo'
import type { BakeryDetail } from '../../../../features/bakery/types'
import { useFavoriteBakeries } from '../../../../features/bakery/useFavoriteBakeries'
import { toMapPoints } from '../../../../features/course/describe'
import MapView from '../../../../shared/components/MapView/MapView'
import styles from './BakerySideCard.module.css'

/** 지도, 연락처, 찜과 담기를 모은 카드. 리뷰를 읽는 동안 따라온다. */
function BakerySideCard({ bakery }: { bakery: BakeryDetail }) {
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const { isFavorite, toggleFavorite, saveFailed } = useFavoriteBakeries(profile !== null)

  function handleFavorite() {
    if (requireLogin('빵집을 찜하려면 로그인이 필요해요.')) void toggleFavorite(bakery.bakeryId)
  }

  return (
    <section className={styles.card} aria-label="위치와 연락처">
      <div className={styles.map}><MapView label={`${bakery.name} 위치`} points={toMapPoints([bakery])} /></div>
      <div className={styles.body}>
        {bakery.closed && <p className="error-text">지금은 문 닫은 곳이에요.</p>}
        <BakeryInfo address={bakery.address} phoneNumber={bakery.phoneNumber} waiting={bakery.waiting} />
        {saveFailed && <p className="error-text" role="alert">찜을 저장하지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}
        <div className={styles.actions}>
          <BakeryActions bakery={bakery} favorite={isFavorite(bakery.bakeryId)} onToggleFavorite={handleFavorite} />
        </div>
      </div>
    </section>
  )
}

export default BakerySideCard
