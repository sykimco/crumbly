import { useState } from 'react'
import type { CourseMapBakery } from '../../types'
import styles from './CourseMap.module.css'
import MapPanel from '../../../../../shared/components/Map/MapPanel'
import MapMarker from '../../../../../shared/components/MapMarker/MapMarker'
type MapType = 'MAP' | 'SATELLITE'

type CourseMapProps = {
    bakeries: CourseMapBakery[]
    totalMinutes: number
}
function CourseMap({
  bakeries,
  totalMinutes,
}: CourseMapProps) {
  const [mapType, setMapType] =
    useState<MapType>('MAP')

  const routePoints = bakeries
    .map((bakery) => `${bakery.x},${bakery.y}`)
    .join(' ')

        return (
            <section
            className={styles.section}
            aria-label="코스 지도"
            >
            <MapPanel
                className={styles.mapPanel}
                ariaLabel="선택한 빵집 코스 지도"
            >
                <div
                className={styles.mapTypeButtons}
                role="group"
                aria-label="지도 유형 선택"
                >
                <button
                    type="button"
                    className={
                    mapType === 'MAP'
                        ? styles.activeMapType
                        : ''
                    }
                    aria-pressed={mapType === 'MAP'}
                    onClick={() => setMapType('MAP')}
                >
                    지도
                </button>

                <button
                    type="button"
                    className={
                    mapType === 'SATELLITE'
                        ? styles.activeMapType
                        : ''
                    }
                    aria-pressed={mapType === 'SATELLITE'}
                    onClick={() => setMapType('SATELLITE')}
                >
                    위성
                </button>
                </div>

                {bakeries.length >= 2 && (
                <svg
                    className={styles.routeLayer}
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <polyline
                    className={styles.routeLine}
                    points={routePoints}
                    />
                </svg>
                )}

                {bakeries.map((bakery, index) => (
                <div
                    key={bakery.id}
                    className={styles.markerPosition}
                    style={{
                    left: `${bakery.x}%`,
                    top: `${bakery.y}%`,
                    }}
                >
                    <MapMarker number={index + 1} />

                    <span className={styles.markerLabel}>
                    {bakery.name}
                    </span>
                </div>
                ))}

                <div
                className={styles.zoomControls}
                aria-label="지도 확대 및 축소"
                >
                <button
                    type="button"
                    aria-label="지도 확대"
                >
                    +
                </button>

                <button
                    type="button"
                    aria-label="지도 축소"
                >
                    −
                </button>
                </div>

                <div className={styles.courseSummary}>
                <span>
                    총 예상 이동시간
                    <strong>{totalMinutes}분</strong>
                </span>

                <span className={styles.divider} />

                <span>
                    빵집
                    <strong>{bakeries.length}곳</strong>
                </span>
                </div>

                {bakeries.length === 0 && (
                <p className={styles.emptyMessage}>
                    빵집을 추가하면 지도에 코스가 표시됩니다.
                </p>
                )}
            </MapPanel>
            </section>
        )
}

export default CourseMap