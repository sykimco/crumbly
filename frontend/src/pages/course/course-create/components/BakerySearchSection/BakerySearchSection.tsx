import ContentSection from "../../../../../shared/components/ContentSection/ContentSection"
import SecondaryButton from "../../../../../shared/components/SecondaryButton/SecondaryButton"
import BakeryCourseCard from "../BakeryCourseCard/BakeryCourseCard"
import styles from './BakerySearchSection.module.css'
import { useState } from "react"
const bakerySearchResults = [
  {
    id: 1,
    name: '테미스 베이커리',
    image: '',
    address: '대전 중구 보문로 168',
    tags: ['크루아상', '잠봉뵈르', '소금빵'],
  },
]


function BakerySearchSection(){
    const [keyword,setKeyword] = useState('')
    return(
        <section className={styles.section}>
            <label
                htmlFor="bakery-search"
                className='sr-only'
                >
                    빵집 검색
                </label>
                <input
                    id="bakery-search"
                    className={styles.searchInput}
                    type="search"
                    value={keyword}
                    placeholder="빵집 이름을 검색해보세요."
                    onChange={(event)=>setKeyword(event.target.value)}/>
                
                <ContentSection
                    title="검색결과"
                    className={styles.resultSection}>
                        <ul className={styles.resultList}>
                            {bakerySearchResults.map((bakery)=>(
                                <li 
                                    key={bakery.id}
                                    className={styles.resultItem}
                                    >
                                    <BakeryCourseCard bakery={bakery}>
                                        <SecondaryButton>
                                            지도에서 보기
                                        </SecondaryButton>

                                        <SecondaryButton>
                                            코스에 추가
                                        </SecondaryButton>
                                    </BakeryCourseCard>
                                </li>
                            ))}
                        </ul>
                </ContentSection>
                   
        </section>
    )
}

export default BakerySearchSection