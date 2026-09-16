import type { ReactNode } from 'react'

import Badge from '../../../../../shared/components/Badge/Badge'
import ImageCard from '../../../../../shared/components/ImageCard/ImageCard'
import type { BakerySummary } from '../../types'

import styles from './BakeryCourseCard.module.css'

type BakeryCourseCardProps = {
  bakery: BakerySummary
  children?: ReactNode
  className?: string
}

function BakeryCourseCard({
    bakery,
    children,
    className = '',
}: BakeryCourseCardProps) {
        return (
            <ImageCard
            imageSrc={bakery.image}
            imageAlt={`${bakery.name} 이미지`}
            className={`${styles.card} ${className}`}
            imageClassName={styles.imageArea}
            >
            <div className={styles.information}>
                <h3 className={styles.name}>
                {bakery.name}
                </h3>

                <p className={styles.address}>
                {bakery.address}
                </p>
            </div>

            {bakery.tags && bakery.tags.length > 0 && (
                <div className={styles.tags}>
                {bakery.tags.map((tag) => (
                    <Badge
                    key={tag}
                    content={tag}
                    />
                ))}
                </div>
            )}

            {children && (
                <div className={styles.actions}>
                {children}
                </div>
            )}
            </ImageCard>
        )
}

export default BakeryCourseCard