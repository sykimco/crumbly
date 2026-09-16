import { useMemo, useState } from 'react'
import ContentSection from '../../../shared/components/ContentSection/ContentSection'
import CourseExploreHero from './components/CourseExploreHero/CourseExploreHero'
import CourseFilterPanel from './components/CourseFilterPanel/CourseFilterPanel'
import CourseGrid from './components/CourseGrid/CourseGrid'
import ShareCourseBanner from './components/ShareCourseBanner/ShareCourseBanner'
import { featuredCourses, sharedCourses } from './mockData'
import type { CourseFilter } from './types'
import styles from './CourseExplorePage.module.css'

const initialFilter: CourseFilter = {
  category: 'all',
  region: 'all',
  keyword: '',
  sort: 'popular',
}

function CourseExplorePage() {
  const [filter, setFilter] =
    useState<CourseFilter>(initialFilter)

  const filteredCourses = useMemo(() => {
    const keyword = filter.keyword.trim().toLowerCase()

        return sharedCourses
            .filter((course) => {
                const matchesCategory =
                filter.category === 'all'
                || course.category === filter.category

                const matchesRegion =
                filter.region === 'all'
                || course.region === filter.region

                const searchableText = [
                course.title,
                course.description,
                course.author,
                ...course.tags,
                ]
                .join(' ')
                .toLowerCase()

                const matchesKeyword =
                keyword === ''
                || searchableText.includes(keyword)

                return (
                matchesCategory
                && matchesRegion
                && matchesKeyword
                )
            })
            .sort((firstCourse, secondCourse) => {
                if (filter.sort === 'popular') {
                return secondCourse.likeCount - firstCourse.likeCount
                }

                return secondCourse.sharedAt.localeCompare(
                firstCourse.sharedAt,
                )
            })
        }, [filter])

        return (
            <div>
                <div className={`container ${styles.page}`}>
                    <CourseExploreHero />

                    <CourseFilterPanel
                    filter={filter}
                    onFilterChange={setFilter}
                    />

                    <ContentSection 
                        title="이번 주 명예의 전당"
                        className={styles.courseSection}
                    >
                    <CourseGrid
                        courses={featuredCourses}
                        showRank
                    />
                    </ContentSection>

                    <ContentSection 
                    title="실시간 공유 코스"
                    className={styles.courseSection}
                    >

                    <CourseGrid courses={filteredCourses} />
                    </ContentSection>

                    <ShareCourseBanner />
                </div>
            </div>
        )
}

export default CourseExplorePage