import { isAxiosError } from 'axios'
import { useState, type FormEvent, type ReactNode } from 'react'
import Button from '../../../../shared/components/Button/Button'
import Field from '../../../../shared/components/Field/Field'
import LocationPicker from '../../../../shared/components/MapView/LocationPicker'
import RadioList from '../../../../shared/components/RadioList/RadioList'
import TextField from '../../../../shared/components/TextField/TextField'
import type { BakeryInput } from '../../api'
import { guessLocation } from '../../guessLocation'
import styles from './BakeryForm.module.css'

const OPEN_OPTIONS = [{ value: 'open', label: '영업 중' }, { value: 'closed', label: '문 닫음' }]

interface BakeryFormProps {
  /** 위치를 모르면 latitude와 longitude를 넣지 않는다. */
  initial: { name: string; address: string; phoneNumber: string | null; closed: boolean; latitude?: number; longitude?: number }
  submitLabel: string
  onSubmit: (input: BakeryInput) => Promise<void>
  /** 저장 버튼 왼쪽에 놓는 버튼 */
  extraAction?: ReactNode
}

/** 빵집의 이름, 주소, 전화번호, 영업 상태, 위치를 적는다. */
function BakeryForm({ initial, submitLabel, onSubmit, extraAction }: BakeryFormProps) {
  const [name, setName] = useState(initial.name)
  const [address, setAddress] = useState(initial.address)
  const [phoneNumber, setPhoneNumber] = useState(initial.phoneNumber ?? '')
  const [closed, setClosed] = useState(initial.closed)
  const [location, setLocation] = useState(
    initial.latitude !== undefined && initial.longitude !== undefined
      ? { latitude: initial.latitude, longitude: initial.longitude } : null,
  )
  const [state, setState] = useState<'editing' | 'saving' | 'badAddress' | 'failed'>('editing')

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!location) return
    setState('saving')
    try {
      await onSubmit({ name: name.trim(), address: address.trim(), phoneNumber: phoneNumber.trim(), closed, ...location })
      setState('editing')
    } catch (cause) {
      setState(isAxiosError(cause) && cause.response?.status === 400 ? 'badAddress' : 'failed')
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <TextField label="이름" maxLength={100} value={name} onChange={(event) => setName(event.target.value)} />
        <TextField
          label="주소"
          maxLength={255}
          hint="시·도부터 적어주세요. 예: 대전광역시 중구 대종로 480"
          invalid={state === 'badAddress'}
          value={address}
          onChange={(event) => setAddress(event.target.value)}
        />
        <TextField label="전화번호" note="선택" maxLength={30} value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} />
        <RadioList
          inline
          label="영업 상태"
          options={OPEN_OPTIONS}
          selected={closed ? 'closed' : 'open'}
          onSelect={(value) => setClosed(value === 'closed')}
        />
      </div>
      <Field label="위치" note={location ? '핀을 끌거나 지도를 눌러 옮겨요' : '지도를 눌러 정해주세요'}>
        <div className={styles.map}>
          <LocationPicker label="빵집 위치" value={location} startAt={guessLocation(initial.address)} onChange={setLocation} />
        </div>
      </Field>
      <div className={styles.footer}>
        <div role="alert" className="error-text">
          {state === 'badAddress' && '주소를 읽지 못했어요. 시·도와 시·군·구를 확인해주세요.'}
          {state === 'failed' && '저장하지 못했어요. 다시 눌러주세요.'}
        </div>
        <div className={styles.actions}>
          {extraAction}
          <Button type="submit" disabled={!name.trim() || !address.trim() || !location || state === 'saving'}>{submitLabel}</Button>
        </div>
      </div>
    </form>
  )
}

export default BakeryForm
