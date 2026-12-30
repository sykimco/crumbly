import { useEffect, useEffectEvent, useRef } from 'react'
import { clusterPoints } from './clusterPoints'
import { createPin } from './createPin'
import type { MapPoint, MapViewProps } from './MapView'
import styles from './MapView.module.css'

const DAEJEON = { lat: 36.3504, lng: 127.3845 }
const CITY_ZOOM = 12
const PLACE_ZOOM = 16
const FIT_MARGIN = { top: 32, right: 28, bottom: 34, left: 28, maxZoom: PLACE_ZOOM }

const CLUSTER_RADIUS = 56
const PIN_SIZE = { bakery: 44, numbered: 40, selected: 60 }
/** 이만큼 확대하면 핀마다 빵집 이름을 적는다. */
const NAME_ZOOM = 15
/** 이보다 확대하면 핀을 묶지 않는다. */
const MAX_CLUSTER_ZOOM = 17

interface Pin {
  /** 모양까지 같은 핀은 다시 만들지 않으려고 쓰는 이름 */
  key: string
  latitude: number
  longitude: number
  zIndex: number
  size: number
  createElement: () => HTMLElement
  onClick?: () => void
}

/** 네이버 지도를 만들고 props와 맞춘다. 스크립트를 다 불러온 뒤에만 그려야 한다. */
function NaverMap({
  label, points, route, selectedId, onSelect, onBoundsChange, fitKey = 0,
}: MapViewProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<naver.maps.Map | null>(null)
  const markersRef = useRef(new Map<string, naver.maps.Marker>())
  // points는 그릴 때마다 새 배열이라, 빵집과 순서가 정말 바뀌었는지 비교할 값을 만든다.
  const pointsKey = points.map((point) => point.id).join(',')
  const routeKey = route?.map(({ path }) => `${path.length}:${path[Math.floor(path.length / 2)]?.latitude}`).join(',')

  const fitPoints = useEffectEvent((map: naver.maps.Map) => {
    if (points.length > 1) {
      const paths = route?.flatMap((leg) => leg.path) ?? []
      map.fitBounds([...points, ...paths].map(toLatLng), FIT_MARGIN)
    } else {
      map.setCenter(points.length === 1 ? toLatLng(points[0]) : DAEJEON)
      map.setZoom(points.length === 1 ? PLACE_ZOOM : CITY_ZOOM)
    }
  })

  const listPins = useEffectEvent((map: naver.maps.Map): Pin[] => {
    if (route) {
      return points.map((point, index) => {
        const selected = point.id === selectedId
        const onClick = onSelect && (() => onSelect(point.id))
        return {
          key: `${index}:${point.id}${selected ? ':selected' : ''}`,
          latitude: point.latitude,
          longitude: point.longitude,
          zIndex: selected ? points.length + 1 : points.length - index,
          size: PIN_SIZE.numbered,
          onClick,
          createElement: () => {
            const pin = createPin({
              label: `${index + 1}번 ${point.name}`, size: PIN_SIZE.numbered, number: index + 1, name: point.name, onClick,
            })
            if (onClick) pin.setAttribute('aria-pressed', String(selected))
            return pin
          },
        }
      })
    }

    const zoom = map.getZoom()
    const clusters = zoom > MAX_CLUSTER_ZOOM
      ? points.map((point) => ({ ...point, points: [point] }))
      : clusterPoints(points, zoom, CLUSTER_RADIUS, selectedId)

    return clusters.map(({ latitude, longitude, points: grouped }) => {
      const [first] = grouped
      const selected = first.id === selectedId
      const onClick = grouped.length > 1
        ? () => map.fitBounds(grouped.map(toLatLng), { ...FIT_MARGIN, maxZoom: MAX_CLUSTER_ZOOM + 1 })
        : onSelect && (() => onSelect(first.id))
      const clustered = grouped.length > 1
      const showName = !clustered && (selected || zoom >= NAME_ZOOM)
      const size = clustered ? PIN_SIZE.numbered : selected ? PIN_SIZE.selected : PIN_SIZE.bakery
      return {
        key: `${grouped.map((point) => point.id).join('+')}${selected ? ':selected' : ''}${showName ? ':name' : ''}`,
        latitude,
        longitude,
        zIndex: selected ? 2 : 1,
        size,
        onClick,
        createElement: () => {
          const pin = createPin({
            label: clustered ? `빵집 ${grouped.length}곳 묶음, 눌러서 확대` : first.name,
            size,
            selected,
            number: clustered ? grouped.length : undefined,
            name: showName ? first.name : undefined,
            onClick,
          })
          if (onSelect && !clustered) pin.setAttribute('aria-pressed', String(selected))
          return pin
        },
      }
    })
  })

  const drawPins = useEffectEvent((map: naver.maps.Map) => {
    const markers = markersRef.current
    const bounds = map.getBounds() as naver.maps.LatLngBounds
    const pins = listPins(map).filter((pin) => bounds.hasLatLng(toLatLng(pin)))
    const keys = new Set(pins.map((pin) => pin.key))

    for (const [key, marker] of markers) {
      if (keys.has(key)) continue
      marker.setMap(null)
      markers.delete(key)
    }
    for (const pin of pins) {
      if (markers.has(pin.key)) continue
      const marker = new naver.maps.Marker({
        map,
        clickable: pin.onClick !== undefined,
        position: toLatLng(pin),
        zIndex: pin.zIndex,
        // CSS로 옮기면 지도가 만든 클릭 영역은 제자리에 남아 옆 핀을 가리므로 anchor로 맞춘다.
        icon: { content: pin.createElement(), anchor: { x: pin.size / 2, y: pin.size / 2 } },
      })
      if (pin.onClick) naver.maps.Event.addListener(marker, 'click', pin.onClick)
      markers.set(pin.key, marker)
    }
  })

  const handleIdle = useEffectEvent((map: naver.maps.Map) => {
    drawPins(map)
    const bounds = map.getBounds() as naver.maps.LatLngBounds
    onBoundsChange?.({
      south: bounds.south(), west: bounds.west(), north: bounds.north(), east: bounds.east(),
    })
  })

  const allowWheelZoom = useEffectEvent(() => route === undefined && onSelect !== undefined)

  useEffect(() => {
    if (!elementRef.current) return
    const map = new naver.maps.Map(elementRef.current, {
      center: DAEJEON,
      zoom: CITY_ZOOM,
      // 작은 안내용 지도에서는 휠이 페이지를 넘기도록 확대를 끈다.
      scrollWheel: allowWheelZoom(),
      zoomControl: true,
      zoomControlOptions: { position: naver.maps.Position.RIGHT_CENTER, style: naver.maps.ZoomControlStyle.SMALL },
    })
    const markers = markersRef.current
    const idle = naver.maps.Event.addListener(map, 'idle', () => handleIdle(map))
    mapRef.current = map

    return () => {
      naver.maps.Event.removeListener(idle)
      markers.clear()
      map.destroy()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    fitPoints(map)
    drawPins(map)
  }, [pointsKey, routeKey, fitKey])

  useEffect(() => {
    if (mapRef.current) drawPins(mapRef.current)
  }, [selectedId])

  const listLegs = useEffectEvent(() => (route ?? []).map(({ path }, index) => ({
    path: (path.length > 1 ? path : points.slice(index, index + 2)).map(toLatLng),
    straight: path.length <= 1,
  })))

  useEffect(() => {
    const map = mapRef.current
    if (!map || routeKey === undefined) return
    const legs = listLegs()
    const lines = [
      ...legs.map(({ path }) => new naver.maps.Polyline({
        map, path, strokeColor: '#ffffff', strokeWeight: 9, strokeOpacity: 1, strokeLineCap: 'round', strokeLineJoin: 'round',
      })),
      ...legs.map(({ path, straight }) => new naver.maps.Polyline({
        map, path, strokeColor: '#8c4d12', strokeWeight: 4, strokeOpacity: 1, strokeLineCap: 'round', strokeLineJoin: 'round',
        strokeStyle: straight ? 'shortdash' : 'solid',
      })),
    ]
    return () => lines.forEach((line) => line.setMap(null))
  }, [pointsKey, routeKey])

  return <div ref={elementRef} className={styles.map} role="group" aria-label={label} />
}

function toLatLng({ latitude, longitude }: Pick<MapPoint, 'latitude' | 'longitude'>) {
  return { lat: latitude, lng: longitude }
}

export default NaverMap
