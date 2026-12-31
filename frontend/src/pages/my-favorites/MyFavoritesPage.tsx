import { useFavoriteBakeries } from '../../features/bakery/useFavoriteBakeries'
import BackLink from '../../shared/components/BackLink/BackLink'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import FavoriteList from './components/FavoriteList/FavoriteList'

function MyFavoritesPage() {
  // RequireAuth 안에 있어서 항상 로그인한 상태다.
  const favorites = useFavoriteBakeries(true)
  return (
    <div className="container">
      <BackLink to="/mypage">마이페이지</BackLink>
      <PageHeader title="찜한 가게" description="별을 눌러 모아둔 가게예요." />
      <FavoriteList {...favorites} />
    </div>
  )
}

export default MyFavoritesPage
