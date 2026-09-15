import styles from './TourPage.module.css'
import BakeryCardList from './components/BakeryCardList/BakeryCardList'
import TourOverview from './components/TourOverview/TourOverview'

function TourPage() {
    return(
        <div className={`container ${styles.page}`}>
            <TourOverview/>
            <BakeryCardList/>
        </div>
    )
}

export default TourPage
