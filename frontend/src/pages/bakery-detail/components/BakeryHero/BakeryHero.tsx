import bagIcon from '../../../../assets/icons/bag.svg'
import starFilledIcon from '../../../../assets/icons/star-filled.svg'
import starIcon from '../../../../assets/icons/star.svg'
import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { useSession } from '../../../../features/auth/session'
import { useBag } from '../../../../features/bakery/bag'
import RatingSummary from '../../../../features/bakery/components/RatingSummary/RatingSummary'
import type { BakeryDetail, BakeryReview } from '../../../../features/bakery/types'
import { useFavoriteBakeries } from '../../../../features/bakery/useFavoriteBakeries'
import type { BakeryTip } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import Cover from '../../../../shared/components/Cover/Cover'
import Icon from '../../../../shared/components/Icon/Icon'
import Tag from '../../../../shared/components/Tag/Tag'
import { averageRating } from '../../summarizeReviews'
import BakeryInfo from '../BakeryInfo/BakeryInfo'
import styles from './BakeryHero.module.css'

interface BakeryHeroProps {
  bakery: BakeryDetail
  reviews: BakeryReview[]
  tips: BakeryTip[]
}

function BakeryHero({ bakery, reviews, tips }: BakeryHeroProps) {
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const { isFavorite, toggleFavorite, saveFailed } = useFavoriteBakeries(profile !== null)
  const { has, toggle } = useBag()
  const favorite = isFavorite(bakery.bakeryId)
  const added = has(bakery.bakeryId)

  function handleFavorite() {
    if (requireLogin('빵집을 찜하려면 로그인이 필요해요.')) void toggleFavorite(bakery.bakeryId)
  }

  return (
    <section className={styles.hero} aria-label="빵집 소개">
      <Cover imageUrl={bakery.imageUrl} breadSize={208} className={styles.picture} />
      <div className={styles.text}>
        <div><Tag tone="brand">{bakery.district}</Tag></div>
        <h1 className={styles.name}>{bakery.name}</h1>
        <RatingSummary rating={averageRating(reviews)} reviewCount={reviews.length} />
        <BakeryInfo bakery={bakery} waitMinutes={tips.flatMap((tip) => tip.waitMinutes ?? [])} />
        {bakery.closed && <p className="error-text">지금은 문 닫은 곳이에요.</p>}
        <div className={styles.actions}>
          {!bakery.closed && (
            <Button size="large" className={styles.action} aria-pressed={added} onClick={() => toggle(bakery)}>
              <Icon src={bagIcon} />{added ? '담았어요' : '코스에 담기'}
            </Button>
          )}
          <Button variant="secondary" size="large" className={styles.action} aria-pressed={favorite} onClick={handleFavorite}>
            <Icon src={favorite ? starFilledIcon : starIcon} />{favorite ? '찜한 가게' : '찜하기'}
          </Button>
        </div>
        {saveFailed && <p className="error-text" role="alert">찜을 저장하지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}
      </div>
    </section>
  )
}

export default BakeryHero
