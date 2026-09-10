import { Link } from 'react-router'
import styles from './Footer.module.css'

function Footer() {
    const currentYear = new Date().getFullYear()
    return(
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <Link
                    to="/"
                    className={styles.brand}
                    aria-label="Crumbly 홈이동"
                    >
                    Crumbly
                </Link>

                <small className={styles.copyright}>
                  © {currentYear} Crumbly
                </small>
            </div>
        </footer>
    )
}

export default Footer