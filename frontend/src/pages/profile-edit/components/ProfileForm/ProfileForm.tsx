import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useSession } from '../../../../features/auth/session'
import { updateMyProfile } from '../../../../features/user/api'
import ProfilePreview from '../../../../features/user/components/ProfilePreview/ProfilePreview'
import type { Profile, ProfileInput } from '../../../../features/user/types'
import Button from '../../../../shared/components/Button/Button'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import ChoiceGrid from '../../../../shared/components/ChoiceGrid/ChoiceGrid'
import Field from '../../../../shared/components/Field/Field'
import PageHeader from '../../../../shared/components/PageHeader/PageHeader'
import TextArea from '../../../../shared/components/TextField/TextArea'
import TextField from '../../../../shared/components/TextField/TextField'
import { BREAD_OPTIONS, type BreadKind } from '../../../../shared/lib/bread'
import AccountInfo from '../AccountInfo/AccountInfo'
import AvatarPicker from '../AvatarPicker/AvatarPicker'
import TasteField from '../TasteField/TasteField'
import styles from './ProfileForm.module.css'

const MAX_NICKNAME = 10
const MAX_INTRODUCTION = 100
const MAX_BREADS = 3

function ProfileForm({ initial }: { initial: Profile }) {
  const navigate = useNavigate()
  const { updateProfile } = useSession()
  const { nickname, avatar, introduction, favoriteBreads, traits } = initial
  const [profile, setProfile] = useState<ProfileInput>({ nickname, avatar, introduction, favoriteBreads, traits })
  /** 저장하기 전에 미리 보여줄 사진 */
  const [photoUrl, setPhotoUrl] = useState(initial.photoUrl)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  /** 다른 사람이 쓰고 있어서 저장하지 못한 닉네임 */
  const [takenNickname, setTakenNickname] = useState<string | null>(null)
  const nicknameError = findNicknameError(profile.nickname.trim(), takenNickname)

  function change(next: Partial<ProfileInput>) {
    setProfile((current) => ({ ...current, ...next }))
  }

  function changePhoto(photo: Blob) {
    change({ photo })
    setPhotoUrl(URL.createObjectURL(photo))
  }

  /** 빵 그림을 고르면 사진 대신 그 그림을 쓴다. */
  function changeAvatar(next: BreadKind) {
    change({ avatar: next, photo: null })
    setPhotoUrl(null)
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (nicknameError) return
    setSaving(true)
    setFailed(false)
    try {
      const input = { ...profile, nickname: profile.nickname.trim(), introduction: profile.introduction.trim() }
      const saved = await updateMyProfile(input)
      if (saved !== 'taken') {
        updateProfile({ nickname: saved.nickname, avatar: saved.avatar, photoUrl: saved.photoUrl })
        navigate('/mypage')
        return
      }
      setTakenNickname(input.nickname)
    } catch {
      setFailed(true)
    }
    setSaving(false)
  }

  return (
    <form className="container" onSubmit={handleSubmit}>
      <PageHeader eyebrow="마이페이지" title="프로필 수정" description="다른 사람에게 보이는 내 모습을 바꿔보세요." />
      <div className={styles.columns}>
        <div className={styles.fields}>
          <AvatarPicker avatar={profile.avatar} photoUrl={photoUrl} onPhotoChange={changePhoto} onAvatarChange={changeAvatar} />
          <TextField
            label="닉네임"
            value={profile.nickname}
            maxLength={MAX_NICKNAME}
            invalid={nicknameError !== null}
            hint={nicknameError ?? '코스와 댓글에 이 이름이 보여요.'}
            counter={`${profile.nickname.length} / ${MAX_NICKNAME}`}
            onChange={(event) => change({ nickname: event.target.value })}
          />
          <TextArea
            label="한 줄 소개"
            note="선택"
            rows={3}
            maxLength={MAX_INTRODUCTION}
            placeholder="어떤 빵을 좋아하는지 적어보세요."
            value={profile.introduction}
            onChange={(event) => change({ introduction: event.target.value })}
          />
          <Field label="좋아하는 빵" note={`${profile.favoriteBreads.length} / ${MAX_BREADS}`}>
            <ChoiceGrid
              label="좋아하는 빵"
              options={BREAD_OPTIONS}
              selected={profile.favoriteBreads}
              max={MAX_BREADS}
              onChange={(next) => change({ favoriteBreads: next })}
            />
          </Field>
          <TasteField traits={profile.traits} onChange={(next) => change({ traits: next })} />
          <AccountInfo />
        </div>

        <aside className={styles.side} aria-label="미리보기">
          <Field label="이렇게 보여요"><ProfilePreview profile={{ ...initial, ...profile, photoUrl }} /></Field>
          <Button type="submit" size="large" disabled={nicknameError !== null || saving}>저장하기</Button>
          <ButtonLink variant="text" to="/mypage">취소</ButtonLink>
          {failed && <p className="error-text" role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
        </aside>
      </div>
    </form>
  )
}

function findNicknameError(nickname: string, taken: string | null) {
  if (nickname.length < 2) return '두 글자 이상 적어주세요.'
  if (nickname === taken) return '다른 사람이 쓰고 있어요. 다른 이름을 적어주세요.'
  return null
}

export default ProfileForm
