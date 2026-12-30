import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { updateMyProfile } from '../../../../features/user/api'
import ProfilePreview from '../../../../features/user/components/ProfilePreview/ProfilePreview'
import type { ProfileInput } from '../../../../features/user/types'
import Button from '../../../../shared/components/Button/Button'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import ChoiceGrid from '../../../../shared/components/ChoiceGrid/ChoiceGrid'
import Field from '../../../../shared/components/Field/Field'
import PageHeader from '../../../../shared/components/PageHeader/PageHeader'
import TextArea from '../../../../shared/components/TextField/TextArea'
import TextField from '../../../../shared/components/TextField/TextField'
import { BREAD_OPTIONS } from '../../../../shared/lib/bread'
import AccountInfo from '../AccountInfo/AccountInfo'
import AvatarPicker from '../AvatarPicker/AvatarPicker'
import TasteField from '../TasteField/TasteField'
import styles from './ProfileForm.module.css'

const MAX_NICKNAME = 10
const MAX_INTRODUCTION = 100
const MAX_BREADS = 3

function ProfileForm({ initial }: { initial: ProfileInput }) {
  const navigate = useNavigate()
  const { nickname, avatar, photoUrl, introduction, favoriteBreads, traits } = initial
  const [profile, setProfile] = useState<ProfileInput>({ nickname, avatar, photoUrl, introduction, favoriteBreads, traits })
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const nicknameValid = profile.nickname.trim().length >= 2

  function change(next: Partial<ProfileInput>) {
    setProfile((current) => ({ ...current, ...next }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!nicknameValid) return
    setSaving(true)
    setFailed(false)
    try {
      await updateMyProfile({ ...profile, nickname: profile.nickname.trim(), introduction: profile.introduction.trim() })
      navigate('/mypage')
    } catch {
      setFailed(true)
      setSaving(false)
    }
  }

  return (
    <form className="container" onSubmit={handleSubmit}>
      <PageHeader eyebrow="마이페이지" title="프로필 수정" description="다른 사람에게 보이는 내 모습을 바꿔보세요." />
      <div className={styles.columns}>
        <div className={styles.fields}>
          <AvatarPicker avatar={profile.avatar} photoUrl={profile.photoUrl} onChange={change} />
          <TextField
            label="닉네임"
            value={profile.nickname}
            maxLength={MAX_NICKNAME}
            invalid={!nicknameValid}
            hint={nicknameValid ? '코스와 댓글에 이 이름이 보여요.' : '두 글자 이상 적어주세요.'}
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
          <Field label="이렇게 보여요"><ProfilePreview profile={profile} /></Field>
          <Button type="submit" size="large" disabled={!nicknameValid || saving}>저장하기</Button>
          <ButtonLink variant="text" to="/mypage">취소</ButtonLink>
          {failed && <p className="error-text" role="alert">저장하지 못했어요. 다시 시도해주세요.</p>}
        </aside>
      </div>
    </form>
  )
}

export default ProfileForm
