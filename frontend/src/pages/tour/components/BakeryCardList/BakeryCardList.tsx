import styles from './BakeryCardList.module.css'
import BakeryCard from '../../../../shared/components/BakeryCard/BakeryCard'
import PrimaryButton from '../../../../shared/components/PrimaryButton/PrimaryButton'
import Badge from '../../../../shared/components/Badge/Badge'
type VisitStatus =
    | 'CURRENT'
    | 'VISITED'
    | 'REVIEWED'

const bakeries = [
  {
    id: 1,
    image: '',
    name: 'Sung Sim Dang',
    description: '대전의 상징적인 빵집',
    address: '대전 중구 대종로480번길 15',
    openingHours: '08:00 - 22:00',
    order: 1,
    status: 'VISITED' as VisitStatus,
  },
  {
    id: 2,
    image: '',
    name: 'Oven Brothers',
    description: '겉면의 바삭함이 일품인 소금빵 맛집',
    address: '대전 중구 목동로 13',
    openingHours: '11:00 - 22:00',
    order: 3,
    status: 'CURRENT' as VisitStatus,
  },
]

function renderVisitAction(status: VisitStatus) {
    switch (status) {
        case 'CURRENT':
            return (
                <PrimaryButton>
                    방문 확인
                </PrimaryButton>
            )
        case 'VISITED':
            return (
                <PrimaryButton>
                    리뷰 쓰기
                </PrimaryButton>
            )
        case 'REVIEWED':
            return (
                <Badge 
                    content='리뷰 완료'
                    variant='success'/>
            )

    }
}

function BakeryCardList() {
    return(
        <section className={styles.list}>
            {bakeries.map((item)=>(
                <BakeryCard
                    key={item.id}
                    image={item.image}
                    name={item.name}
                    description={item.description}
                    address={item.address}
                    openingHours={item.openingHours}
                    titleExtra={<Badge content={`${item.order}번째 장소`}/>}>
                        {renderVisitAction(item.status)}
                        </BakeryCard>
                    
            ))}
        </section>
    )
}

export default BakeryCardList