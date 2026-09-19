import { Link, NavLink, useNavigate } from "react-router"
import styles from "./Header.module.css"
import profileIcon from "../../../assets/icons/profile.png"
import searchIcon from '../../../assets/icons/search.png'
import PrimaryButton from "../PrimaryButton/PrimaryButton"
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { logoutUser } from '../../../features/auth/authSlice'

const menus = [
    { label: 'Home', path: '/'},
    { label: 'Explore', path: '/course/explore'},
    // { label: 'My Course', path: '/course/my'},
]


function Header() {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()


    const isLoggedIn = useAppSelector((state)=>state.auth.status === 'authenticated')



    async function handleAuthAction() {
        if (!isLoggedIn) {
            navigate('/login')
            return
        }

        const result = await dispatch(logoutUser())

        if(logoutUser.fulfilled.match(result)) {
            navigate('/')
        }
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

                        {isLoggedIn && (
                            <NavLink
                                to="/course/my"
                                className={({ isActive }) =>
                                `${styles.navLink} ${
                                    isActive ? styles.active : ''
                                }`
                            }>
                            My Course
                        </NavLink>
                    )}
                    </nav>

                    <div className={styles.actions}>

                        {isLoggedIn && <PrimaryButton onClick={()=>navigate('/course/create')}>
                            Create Course +
                            </PrimaryButton>}

                        <PrimaryButton
                            onClick={handleAuthAction}
                        >{isLoggedIn?"Logout":"Sign In / Sign Up"}
                        </PrimaryButton>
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
