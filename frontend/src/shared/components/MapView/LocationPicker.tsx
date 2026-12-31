import { useEffect, useEffectEvent, useRef } from 'react'
import { useNaverMaps } from './useNaverMaps'
import styles from './MapView.module.css'

const PICKED_ZOOM = 17
const SEARCH_ZOOM = 12

interface Location {
  latitude: number
  longitude: number
}

interface LocationPickerProps {
  label: string
  /** 고른 자리. 아직 없으면 null */
  value: Location | null
  /** 고른 자리가 없을 때 처음 보여줄 곳 */
  startAt: Location
  onChange: (location: Location) => void
}

/** 지도를 누르거나 핀을 끌어 한 자리를 고른다. 부모의 크기를 꽉 채운다. */
function LocationPicker(props: LocationPickerProps) {
  const status = useNaverMaps()
  if (status === 'ready') return <PickerMap {...props} />
  return (
    <div className={`${styles.map} ${styles.message}`} role="status">
      {status === 'loading' ? '지도를 불러오고 있어요.' : '지도를 불러오지 못했어요. 새로고침해주세요.'}
    </div>
  )
}

function PickerMap({ label, value, startAt, onChange }: LocationPickerProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const notify = useEffectEvent((coord: naver.maps.Coord) => {
    // DB가 소수점 일곱 자리까지 보관한다.
    onChange({ latitude: Number(coord.y.toFixed(7)), longitude: Number(coord.x.toFixed(7)) })
  })
  const getStart = useEffectEvent(() => ({ value, center: value ?? startAt }))

  useEffect(() => {
    if (!elementRef.current) return
    const start = getStart()
    const center = { lat: start.center.latitude, lng: start.center.longitude }
    const map = new naver.maps.Map(elementRef.current, {
      center, zoom: start.value ? PICKED_ZOOM : SEARCH_ZOOM, zoomControl: true,
      zoomControlOptions: { position: naver.maps.Position.RIGHT_CENTER, style: naver.maps.ZoomControlStyle.SMALL },
    })
    const marker = new naver.maps.Marker({ map: start.value ? map : undefined, position: center, draggable: true })
    const listeners = [
      naver.maps.Event.addListener(map, 'click', (event: { coord: naver.maps.Coord }) => {
        marker.setPosition(event.coord)
        marker.setMap(map)
        notify(event.coord)
      }),
      naver.maps.Event.addListener(marker, 'dragend', () => notify(marker.getPosition())),
    ]
    return () => {
      naver.maps.Event.removeListener(listeners)
      map.destroy()
    }
  }, [])

  return <div ref={elementRef} className={styles.map} role="group" aria-label={label} />
}

export default LocationPicker
