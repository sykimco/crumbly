import { Link, NavLink, useNavigate } from "react-router"
import styles from "./Header.module.css"
import profileIcon from "../../../assets/icons/profile.png"
import searchIcon from '../../../assets/icons/search.png'
import PrimaryButton from "../PrimaryButton/PrimaryButton"
import { useSession } from "../../../features/auth/session"

const menus = [
    { label: 'Home', path: '/'},
    { label: 'Explore', path: '/course/explore'},
    { label: 'My Course', path: '/course/my'},
]

function Header() {
    const navigate = useNavigate()

    const { profile } = useSession()
    const isLoggedIn = profile !== null

    const handleMainAction = () => {
        navigate(isLoggedIn ? '/course/create' : "/login")
    }
    return(
        <header className={styles.header}>
            <div className={styles.inner}>
                <Link
                    to="/"
                    className={`${styles.brand}`}
                    aria-label="Crumbly 홈이동"
                    >
                        Crumbly
                    </Link>

                    <nav className={styles.navigation} aria-label="주요메뉴">
                        {menus.map((menu)=>(
                            <NavLink
                                key={menu.path}
                                to={menu.path}
                                end={menu.path === '/'}
                                className={({isActive})=>
                                `${styles.navLink} ${isActive ? styles.active : ''}`}>
                                    {menu.label}
                                </NavLink>
                        ))}
                    </nav>

                    <div className={styles.actions}>
                        <PrimaryButton
                            onClick={handleMainAction}
                        >{isLoggedIn?"Create Course +":"Sign In / Sign Up"}</PrimaryButton>
                        <Link 
                            to="/bakery-search"
                            className={`${styles.iconLink} flex-center`}
                            aria-label='검색'
                        >
                            <img 
                                src={searchIcon}
                                className={styles.icon}
                                alt=""
                            />
                        </Link>
                        {isLoggedIn && (
                             <Link
                            to="/mypage"
                            className={`${styles.iconLink} flex-center`}
                            aria-label="마이페이지"
                            >
                            <img
                                src={profileIcon}
                                className={styles.icon}
                                alt=""
                                />
                            </Link>
                        )}
                       
                    </div>
            </div>
        </header>
    )
}
export default Header
