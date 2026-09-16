import { useNavigate } from 'react-router'

import InfoCard from '../../../../shared/components/InfoCard/InfoCard'
import styles from './TourOverview.module.css'
import MapPanel from '../../../../shared/components/Map/MapPanel'
import MapMarker from '../../../../shared/components/MapMarker/MapMarker'

const tourInformation = [
  { label: '예상 시간', value: '4시간', icon: '◷' },
  { label: '이동 수단', value: '대중교통', icon: '▣' },
  { label: '진행도', value: '2/4 방문 완료', icon: '⚑' },
]

const marks = [
    {
        id: 1,
        x: 24,
        y: 42
    },
    {
        id: 2,
        x: 62,
        y: 65
    },
    {
        id: 3,
        x: 55,
        y: 20
    },
    {
        id: 4,
        x: 78,
        y: 48
    },
]

function TourOverview() {
  const navigate = useNavigate()

  return (
    <section className={styles.overview} aria-labelledby="tour-title">
      <button
        type="button"
        className={styles.backButton}
        onClick={() => navigate(-1)}
      >
        <span aria-hidden="true">←</span>
        코스 목록으로 돌아가기
      </button>

      <div className={styles.layout}>
        <div className={styles.summary}>
          <span className={styles.category}>Curated Course</span>

          <h1 id="tour-title" className={styles.title}>
            대전 소금빵 투어
          </h1>

          <p className={styles.description}>
            바삭하고 고소한 풍미를 찾아 떠나는
            <br />
            대전 최고의 소금빵 맛집 투어
          </p>

          <div className={styles.infoCardList}>
            {tourInformation.map((item) => (
              <InfoCard
                key={item.label}
                icon={<span aria-hidden="true">{item.icon}</span>}
                label={item.label}
                value={item.value}
              />
            ))}
          </div>
        </div>

        <div className={styles.visualArea}>
          <MapPanel ariaLabel='코스지도미리보기'>
            {marks.map(item=>(
                <div
                    key={item.id}
                    className={styles.markerPosition}
                    style={{
                        left:`${item.x}%`,
                        top:`${item.y}%`,
                    }}
                    >
                        <MapMarker
                            number={item.id}
                        />
                    </div>
            ))}
          </MapPanel>
        </div>
      </div>
    </section>
  )
}

export default TourOverview
