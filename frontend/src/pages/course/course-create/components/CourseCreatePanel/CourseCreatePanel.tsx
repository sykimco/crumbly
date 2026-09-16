import type { TransportType } from '../../types'
import BakerySearchSection from '../BakerySearchSection/BakerySearchSection'
import SelectedBakeryList from '../SelectedBakeryList/SelectedBakeryList'
import TransportSelector from '../TransportSelector/TransportSelector'
import { useState } from 'react'
import styles from './CourseCreatePanel.module.css'
import PrimaryButton from '../../../../../shared/components/PrimaryButton/PrimaryButton'
import ToggleSwitch from '../../../../../shared/components/ToggleSwitch/ToggleSwitch'

const selectedBakeryList = [
  {
    id: 1,
    name: '테미스 베이커리',
    image: '',
    address: '대전 중구 보문로 168',
    tags: ['크루아상', '잠봉뵈르', '소금빵'],
  },
  {
    id: 2,
    name: '테미스 베이커리',
    image: '',
    address: '대전 중구 보문로 168',
    tags: ['크루아상', '잠봉뵈르', '소금빵'],
  },
  {
    id: 3,
    name: '테미스 베이커리',
    image: '',
    address: '대전 중구 보문로 168',
    tags: ['크루아상', '잠봉뵈르', '소금빵'],
  },
]

function handleRemoveBakery(){

}

function handleResetBakeries() {

}
function CourseCreatePanel() {
    const [transport, setTransport] = useState<TransportType>('TRANSIT')
    const [isPublic,setIsPublic] = useState(true)
    return(
    <aside className={styles.panel}>
        <header className={styles.header}>
            <h1 className={styles.title}>나만의 코스 만들기</h1>
            <p className={styles.description}>가고 싶은 빵집을 추가하고 방문 순서를 정해보세요.</p>
        </header>

        <TransportSelector 
            value={transport} onChange={setTransport}/>
        <BakerySearchSection/>
        <SelectedBakeryList
            bakeries={selectedBakeryList}
            travelMinutes={[30,40,59]}
            onRemove={handleRemoveBakery}
            onReset={handleResetBakeries}
        />
         
         <div className={styles.courseSetting}>
            <div className={styles.field}>
                <label htmlFor="courseName">
                    코스 이름
                </label>

                <input
                    id="courseName"
                    type="text"
                    placeholder="나만의 코스 이름을 입력해주세요"
                />
            </div>

            <div className={styles.visibility}>
                <div>
                    <strong>공개 설정</strong>
                    <p>
                        다른 사용자들이 이 코스를 볼 수 있어요.
                    </p>
                </div>

                <ToggleSwitch
                    checked={isPublic}
                    onChange={setIsPublic}
                    ariaLabel="코스 공개 여부"
                />
            </div>
        </div>

         <PrimaryButton>코스 저장하기</PrimaryButton>
         
    </aside>
    )
}

export default CourseCreatePanel