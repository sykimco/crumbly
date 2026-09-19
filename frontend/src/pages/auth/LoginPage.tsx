import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import styles from './LoginPage.module.css'

import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { loginUser } from '../../features/auth/authSlice'

function LoginPage() {
    const dispatch = useAppDispatch()

    const {
        status,
        error: loginError,

    } = useAppSelector((state)=>state.auth)

    const isSubmitting = status === 'loading'
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [keepLoggedIn, setKeepLoggedIn] = useState(false)


    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        try {
            await dispatch(
                loginUser({
                    email,
                    password
                }),
            ).unwrap()
            navigate('/', {
                replace: true,
            })
        } catch{
            // 로그인 오류는 authSlice에서 처리
        }
        }
    

    return(
        <section
            className="centered-page"
            aria-labelledby='login-title'
            >
                <div className={`${styles.loginContainer} flex-column w-full text`}>
                    <h1
                      className='text-center'
                      id="login-title">로그인</h1>
                    
                    <form 
                        className={`${styles.loginForm} flex-column`}
                        onSubmit={handleSubmit}
                        >
                        <div className={`${styles.field} flex-column`}>
                            <label>이메일</label>
                            <input 
                                id = 'email'
                                name = 'email'
                                type='email'
                                value={email}
                                placeholder='example@bread.kr'
                                autoComplete='email'
                                onChange={(event)=>
                                    setEmail(event.target.value)
                                }
                                required
                                />
                        </div>
                        
                        <div className={`${styles.field} flex-column`}>
                            <label htmlFor='password'>비밀번호</label>
                            <input 
                                id = 'password'
                                name = 'password'
                                type='password'
                                value={password}
                                placeholder='비밀번호를 입력해주세요.'
                                onChange={(event)=>
                                    setPassword(event.target.value)
                                }
                                required
                                />
                        </div>
                        
                    <div className={`${styles.options} flex-between`}>
                        <label className={`${styles.checkbox} flex-center`}>
                            <input
                                type='checkbox'
                                checked={keepLoggedIn}
                                onChange={(event)=>
                                    setKeepLoggedIn(event.target.checked)
                                }
                            />
                            로그인 상태 유지
                        </label>

                        <Link to="/password/reset">비밀번호 찾기</Link>
                        </div>

                        {loginError && (
                            <p role="alert"
                               className={styles.errorMessage}>
                                {loginError}
                               </p>
                        )}

                        <button 
                            type="submit" 
                            className={`${styles.loginButton} w-full`}
                            disabled={
                                isSubmitting ||
                                !email.trim() ||
                                !password
                            }>
                            {isSubmitting ? '로그인 중...' : '로그인'}
                        </button>
                    </form>

                    <div className="w-full text-center">
                        갓 구운 빵 한조각의 설렘
                    </div>

                    <p className="text-center">
                        아직 회원이 아니신가요?{'  '}
                        <Link to="/signup">회원가입하기</Link>
                        </p>

                    </div>
            
        </section>
    )
}

export default LoginPage