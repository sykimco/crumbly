import axios from 'axios'
import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { signUp } from '../../features/auth/api'
import { 
  useSignUpAvailability,
  type AvailabilityStatus
 } from './hooks/useSignUpAvailability'
import styles from './SignUpPage.module.css'

function SignupPage() {
  const navigate = useNavigate()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string|null>
  (null)

  const {
  email,
  nickname,
  emailStatus,
  nicknameStatus,
  isEmailVerified,
  isNicknameVerified,
  updateEmail,
  updateNickname,
  checkDuplicate,
} = useSignUpAvailability()

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const getValue = (name: string) =>
      formData.get(name)?.toString() ?? ''

      setSubmitError(null)

      if(!isEmailVerified){
        setSubmitError('이메일 중복 확인을 해주세요.')
        return
      }

      if(!isNicknameVerified){
        setSubmitError('닉네임 중복 확인을 해주세요.')
        return
      }

      setIsSubmitting(true)

      try {
        await signUp({
          name: getValue('name'),
          nickname: getValue('nickname'),
          email: getValue('email'),
          password: getValue('password'),
          passwordConfirm: getValue('passwordConfirm'),
          requiredAgreement: formData.has('requiredAgreement'),
          marketingAgreement: formData.has('marketingAgreement'),
    })

        navigate('/login', {
          replace: true,
          state: {
            message: "회원가입이 완료되었습니다."
          },
        })
      } catch(error) {
        if(axios.isAxiosError(error)){
          const responseData = error.response?.data as
          | {detail?: string;message?:string}
          | undefined

          setSubmitError(
            responseData?.detail ??
              responseData?.message ??
                '회원가입에 실패했습니다.'
          )
        } else {
          setSubmitError('회원가입에 실패했습니다.')
        }
      }finally{
        setIsSubmitting(false)
      }

  }

  
  return (
    <section className="centered-page">
      <div className={`${styles.signupCard} flex-column w-full`}>
        <div
          className={`${styles.introduction} flex-column text-center`}
        >
          <div className={`${styles.logoMark} flex-center`}>
            <span aria-hidden="true">(logo)</span>
          </div>

          <p className={styles.eyebrow}>
            DAEJEON BAKERY TOUR
          </p>

          <h1 className={styles.title}>
            회원가입
          </h1>

          <p className={styles.description}>
            대전의 숨은 빵집과 
            나만의 지도를 완성해보세요.
          </p>
        </div>

        <form
          className={`${styles.signupForm} flex-column`}
          onSubmit={handleSubmit}
        >
          <div className={`${styles.field} flex-column`}>
            <label htmlFor="name">
              이름 <span aria-hidden="true">*</span>
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="홍길동"
              autoComplete="name"
              required
            />
          </div>

          <div className={`${styles.field} flex-column`}>
            <label htmlFor="nickname">
              Crumbly 닉네임 <span aria-hidden="true">*</span>
            </label>

            <input
              id="nickname"
              name="nickname"
              type="text"
              value={nickname}
              minLength={2}
              maxLength={10}
              placeholder="예: 소금빵마니아 (2~10자)"
              aria-describedby="nickname-help"
              onChange={(event) =>
                updateNickname(event.target.value)
              }
              onBlur={() => checkDuplicate('nickname')}
              required
            />

            {duplicateText(nicknameStatus,'nickname')}

            <small
              id="nickname-help"
              className={styles.helperText}
            >
              맵 리뷰 및 코스 공유 시 표시됩니다.
            </small>
          </div>

          <div className={`${styles.field} flex-column`}>
            <label htmlFor="email">
              이메일 주소 <span aria-hidden="true">*</span>
            </label>

            <div className={styles.emailRow}>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                placeholder="example@bread.kr"
                autoComplete="email"
                onChange={(event) =>
                  updateEmail(event.target.value)
                }
                required
              />


              <button
                type="button"
                className={styles.checkButton}
                onClick={()=>checkDuplicate('email')}
                disabled={!email.trim() || emailStatus === 'checking'}
              >
                {emailStatus === 'checking' 
                ? "확인 중..." 
                : "중복 확인"
                }
              </button>
            </div>

            {duplicateText(emailStatus,'email')}

          </div>

          <div className={`${styles.field} flex-column`}>
            <label htmlFor="password">
              비밀번호 <span aria-hidden="true">*</span>
            </label>

            <div className={styles.inputControl}>
              <input
                id="password"
                name="password"
                type="password"
                minLength={8}
                placeholder="영문, 숫자, 특수문자 포함 8자 이상"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className={styles.inputAction}
                aria-label="비밀번호 보기"
              >
                보기
              </button>
            </div>
          </div>

          <div className={`${styles.field} flex-column`}>
            <label htmlFor="passwordConfirm">
              비밀번호 확인 <span aria-hidden="true">*</span>
            </label>

            <input
              id="passwordConfirm"
              name="passwordConfirm"
              type="password"
              minLength={8}
              placeholder="비밀번호를 한 번 더 입력해 주세요"
              autoComplete="new-password"
              required
            />
          </div>

          <fieldset
            className={`${styles.agreementBox} flex-column`}
          >
            <legend className="sr-only">약관 동의</legend>

            <div className={styles.agreementItem}>
              <input
                id="requiredAgreement"
                name="requiredAgreement"
                type="checkbox"
                required
              />

              <label htmlFor="requiredAgreement">
                [필수] 만 14세 이상이며 이용약관 및
                개인정보처리방침에 동의합니다.
              </label>
            </div>

            <div className={styles.agreementItem}>
              <input
                id="marketingAgreement"
                name="marketingAgreement"
                type="checkbox"
              />

              <label htmlFor="marketingAgreement">
                [선택] 신규 빵집 및 스탬프 투어 혜택 알림 받기
              </label>
            </div>
          </fieldset>
          
          {submitError && (
            <p role='alert' className={styles.errorMessage}>
              {submitError}
            </p>
          )}

          <button
            type="submit"
            className={`${styles.submitButton} w-full`}
            disabled={
              isSubmitting ||
              !isEmailVerified ||
              !isNicknameVerified
            }
          >
            {isSubmitting? '가입중...':'가입하기->'}
          </button>
        </form>

        <p className={`${styles.loginGuide} text-center`}>
          이미 Crumbly 회원이신가요?{' '}
          <Link to="/login">로그인하기</Link>
        </p>
      </div>
    </section>
  )
}

export default SignupPage

type DuplicateField = 'email' | 'nickname'

function duplicateText(
  status: AvailabilityStatus,
  field: DuplicateField,
) {
  const fieldText = field ==="email" ? "이메일" : "닉네임"

  if (status === 'checking') {
    return (
      <small className={styles.helperText}>
        {fieldText} 확인 중...
      </small>
    )
  }

  if (status === 'available')
    return(
    <small className={styles.successMessage}>
      사용할수 있는 {fieldText}입니다.
    </small>
  ) 

  if (status === 'duplicate')
    return(
    <small role="alert" className={styles.errorMessage}>
      이미 사용중인 {fieldText}입니다.
    </small>
  ) 

  if (status === 'error') {
    return (
      <small
        role="alert"
        className={styles.errorMessage}
      >
        {fieldText}을 확인하지 못했습니다.
      </small>
    )
  }

  return null
  
}