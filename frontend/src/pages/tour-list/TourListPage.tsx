import TourListOverview from "./components/TourListOverview/TourListOverview"
import TourList from "./components/TourList/TourList"
import styles from './TourListPage.module.css'
function TourListPage(){
    return(
        <div className={`container ${styles.page}`}>
            <TourListOverview courseCount={4}/>
            <TourList/>
        </div>
    )
}

export default TourListPage