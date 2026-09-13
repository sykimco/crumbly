import { type FormEvent } from 'react'
import { Link } from 'react-router'
import styles from './SignupPage.module.css'

function SignupPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // TODO: 회원가입 API 연결
  }

  function handleEmailCheck() {
    // TODO: 이메일 중복 확인 API 연결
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
              minLength={2}
              maxLength={10}
              placeholder="예: 소금빵마니아 (2~10자)"
              aria-describedby="nickname-help"
              required
            />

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
                placeholder="example@bread.kr"
                autoComplete="email"
                required
              />

              <button
                type="button"
                className={styles.checkButton}
                onClick={handleEmailCheck}
              >
                중복 확인
              </button>
            </div>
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

          <button
            type="submit"
            className={`${styles.submitButton} w-full`}
          >
            가입하기 →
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