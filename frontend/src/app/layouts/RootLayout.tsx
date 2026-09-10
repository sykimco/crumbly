import { Outlet } from "react-router";
import Header from '../../shared/components/layouts/Header'
import Footer from '../../shared/components/layouts/Footer'
import styles from './RootLayout.module.css'
function RootLayout() {
    return(
        <>
            <div className={styles.layout}>
                <Header/>

                <main className={styles.main}>
                <Outlet/>
            </main>
            
            <Footer/>
            </div>
        </>
    )
}

export default RootLayout