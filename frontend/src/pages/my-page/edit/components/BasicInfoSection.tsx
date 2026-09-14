import styles from './BasicInfoSection.module.css'

function BasicInfoSection() {
        return (
            <section className={styles.section}>
            <header className={`${styles.header} flex-between`}>
                <h2>기본 정보</h2>
                <p>나를 표현하는 정보를 입력해주세요.</p>
            </header>

            <div className={`${styles.fields} flex-column`}>
                <div className={styles.field}>
                <label htmlFor="nickname">
                    닉네임 <span aria-hidden="true">*</span>
                </label>

                <div className={styles.control}>
                    <input
                    id="nickname"
                    name="nickname"
                    type="text"
                    maxLength={20}
                    defaultValue="수연님"
                    />

                    <small>3 / 20</small>
                </div>
                </div>

                <div className={styles.field}>
                <label htmlFor="introduction">한 줄 소개</label>

                <div className={styles.control}>
                    <textarea
                    id="introduction"
                    name="introduction"
                    rows={3}
                    maxLength={100}
                    defaultValue={'오늘도 빵집을 향해 떠나볼까요?\n좋은 빵, 좋은 하루!'}
                    />

                    <small>22 / 100</small>
                </div>
                </div>

                <div className={styles.field}>
                <label htmlFor="email">이메일</label>

                <div className={styles.control}>
                    <input
                    id="email"
                    name="email"
                    type="email"
                    defaultValue="sooyeon@email.com"
                    readOnly
                    />

                    <small>이메일은 변경할 수 없습니다.</small>
                </div>
                </div>

                <div className={styles.field}>
                <label htmlFor="newPassword">비밀번호 변경</label>

                <div className={styles.control}>
                    <input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    placeholder="새 비밀번호를 입력하세요."
                    autoComplete="new-password"
                    />

                    <small>
                    영문, 숫자, 특수문자를 포함한 8자 이상으로 입력해주세요.
                    </small>
                </div>
                </div>
            </div>
            </section>
        )
}

export default BasicInfoSection