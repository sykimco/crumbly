import CourseCreatePanel from './components/CourseCreatePanel/CourseCreatePanel'
import CourseMap from './components/CourseMap/CourseMap'
import styles from './CourseCreatePage.module.css'
import type { CourseMapBakery } from './types'
const mapBakeries: CourseMapBakery[] = [
  {
    id: 1,
    name: '성심당 본점',
    image: '',
    address: '대전 중구 대종로480번길 15',
    x: 38,
    y: 55,
  },
  {
    id: 2,
    name: '오븐브라더스',
    image: '',
    address: '대전 유성구 온천북로33번길',
    x: 64,
    y: 47,
  },
  {
    id: 3,
    name: '하레하레',
    image: '',
    address: '대전 서구 둔산로 155',
    x: 82,
    y: 34,
  },
]

function CourseCreatePage() {
    return(
        <div className={styles.page}>
            <CourseCreatePanel/>
            <CourseMap
                bakeries={mapBakeries}
                totalMinutes={42}/>
        </div>
    )
}

export default CourseCreatePage