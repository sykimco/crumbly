import { Link } from 'react-router'
import ContentSection from '../../../shared/components/ContentSection/ContentSection'
import ImageCard from '../../../shared/components/ImageCard/ImageCard'
import styles from './MyCourseSection.module.css'
import type { MyCourseCardItem } from '../types'


type MyCourseSectionProps = {
    courses: MyCourseCardItem[]
}

function MyCourseSection({
    courses,
}: MyCourseSectionProps) {
        return(
            <ContentSection
                title="내가 만든 코스"
                morePath="/course/my">
                    <ul className={styles.grid}>
                        {courses.map((course)=>(
                            <li key={course.id}>
                                <ImageCard
                                    imageSrc={course.imageSrc}
                                    imageAlt={course.title}
                                    overlay={
                                        <span className={styles.badge}>
                                            {course.bakeryCount}곳 코스
                                        </span>
                                    }>
                                        <h3>
                                            <Link to={`/course/${course.id}`}>
                                            {course.title}
                                            </Link>
                                        </h3>

                                        <p>{course.description}</p>

                                        <span>
                                            {course.savedCount}명이 저장했어요
                                        </span>
                                    </ImageCard>
                            </li>
                            
                        ))}

                        <li>
                            <Link
                                to="/course/create"
                                className={`${styles.createCard} flex-center`}>
                                    <span className="text-center">
                                        <strong>＋</strong>
                                        <br/>
                                        새 코스 만들기
                                        <br/>
                                        <small>
                                            나만의 코스를 만들어보세요!
                                        </small>
                                    </span>
                                </Link>
                        </li>
                    </ul>
                </ContentSection>
        )
}

export default MyCourseSection