import { useState } from 'react'
import {
  checkEmailAvailability,
  checkNicknameAvailability,
} from '../../../features/auth/api'

export type AvailabilityStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'duplicate'
  | 'error'

type DuplicateField = 'email' | 'nickname'

export function useSignUpAvailability() {
  const [email, setEmail] = useState('')
  const [checkedEmail, setCheckedEmail] = useState<string | null>(null)
  const [emailStatus, setEmailStatus] = useState<AvailabilityStatus>('idle')

  const [nickname, setNickname] = useState('')
  const [checkedNickname, setCheckedNickname] = useState<string | null>(null)
  const [nicknameStatus, setNicknameStatus] = useState<AvailabilityStatus>('idle')

  function updateEmail(value: string) {
    setEmail(value)
    setCheckedEmail(null)
    setEmailStatus('idle')
  }

  function updateNickname(value: string) {
    setNickname(value)
    setCheckedNickname(null)
    setNicknameStatus('idle')
  }

  async function checkDuplicate(field: DuplicateField) {
    const isEmail = field === 'email'

    const value = isEmail ? email.trim().toLowerCase() : nickname.trim()

    const setStatus = isEmail ? setEmailStatus : setNicknameStatus

    const setCheckedValue = isEmail ? setCheckedEmail : setCheckedNickname

    const checkAvailability = isEmail ? checkEmailAvailability : checkNicknameAvailability

    if (!value) {
      setStatus('error')
      return
    }

    if (!isEmail && value.length < 2) {
      setStatus('error')
      return
    }

    setStatus('checking')

    try {
      const result = await checkAvailability(value)

      if (result.available) {
        setCheckedValue(value)
        setStatus('available')
      } else {
        setCheckedValue(null)
        setStatus('duplicate')
      }
    } catch {
      setCheckedValue(null)
      setStatus('error')
    }
  }

  const normalizedEmail = email.trim().toLowerCase()
  const normalizedNickname = nickname.trim()

  const isEmailVerified = emailStatus === 'available' && checkedEmail === normalizedEmail

  const isNicknameVerified = nicknameStatus === 'available' && checkedNickname === normalizedNickname

  return {
    email,
    nickname,
    emailStatus,
    nicknameStatus,
    isEmailVerified,
    isNicknameVerified,
    updateEmail,
    updateNickname,
    checkDuplicate,
  }
}