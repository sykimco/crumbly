import { useId, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { updateMyProfile } from '../../../../features/user/api'
import ProfileCard from '../../../../features/user/components/ProfileCard/ProfileCard'
import type { ProfileInput } from '../../../../features/user/types'
import BackLink from '../../../../shared/components/BackLink/BackLink'
import Button from '../../../../shared/components/Button/Button'
import TextField from '../../../../shared/components/TextField/TextField'
import AvatarPicker from '../AvatarPicker/AvatarPicker'
import FavoriteBreadPicker from '../FavoriteBreadPicker/FavoriteBreadPicker'
import styles from './ProfileForm.module.css'

const MAX_INTRODUCTION = 100

function isValidNickname(nickname: string) {
  const { length } = nickname.trim()
  return length >= 2 && length <= 10
}

function ProfileForm({ initial }: { initial: ProfileInput }) {
  const navigate = useNavigate()
  const introductionId = useId()
  const [profile, setProfile] = useState<ProfileInput>({
    nickname: initial.nickname,
    avatar: initial.avatar,
    introduction: initial.introduction,
    favoriteBreads: initial.favoriteBreads,
  })
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const nicknameValid = isValidNickname(profile.nickname)

  function change(next: Partial<ProfileInput>) {
    setProfile((current) => ({ ...current, ...next }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!nicknameValid) return
    setSaving(true)
    setFailed(false)
    try {
      await updateMyProfile({
        ...profile,
        nickname: profile.nickname.trim(),
        introduction: profile.introduction.trim(),
      })
      navigate('/mypage')
    } catch {
      setFailed(true)
      setSaving(false)
    }
  }

  return (
    <form className={`container-narrow ${styles.page}`} onSubmit={handleSubmit}>
      <BackLink to="/mypage">마이페이지</BackLink>
      <h1 className="page-title">프로필 수정</h1>

      <div className={styles.columns}>
        <div className={styles.fields}>
          <AvatarPicker selected={profile.avatar} onSelect={(avatar) => change({ avatar })} />
          <TextField
            label="닉네임"
            value={profile.nickname}
            invalid={!nicknameValid}
            hint={nicknameValid ? '2~10자. 공개한 코스에 이 이름이 보여요.' : '닉네임을 2~10자로 적어주세요.'}
            onChange={(event) => change({ nickname: event.target.value })}
          />
          <div className={styles.introduction}>
            <label htmlFor={introductionId}>한 줄 소개</label>
            <textarea
              id={introductionId}
              rows={2}
              maxLength={MAX_INTRODUCTION}
              placeholder="어떤 빵을 좋아하나요?"
              value={profile.introduction}
              onChange={(event) => change({ introduction: event.target.value })}
            />
            <p>{MAX_INTRODUCTION - profile.introduction.length}자 더 쓸 수 있어요</p>
          </div>
          <FavoriteBreadPicker
            selected={profile.favoriteBreads}
            onChange={(favoriteBreads) => change({ favoriteBreads })}
          />
        </div>

        <aside className={styles.side}>
          <h2 className="sub-title">다른 사람에게 이렇게 보여요</h2>
          <ProfileCard profile={profile} />
          <Button type="submit" size="large" disabled={!nicknameValid || saving}>저장하기</Button>
          {failed && <p className={styles.error} role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
        </aside>
      </div>
    </form>
  )
}

export default ProfileForm
