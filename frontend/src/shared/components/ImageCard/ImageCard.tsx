import type { ReactNode } from 'react'
import styles from './ImageCard.module.css'

type ImageCardPrpos = {
    imageSrc?: string
    imageAlt : string
    children : ReactNode
    overlay?: ReactNode
    className?: string
    imageClassName?: string
}

function ImageCard({
    imageSrc,
    imageAlt,
    children,
    overlay,
    className='',
    imageClassName='',
}: ImageCardPrpos) {
    return (
        <article className={`${styles.card} ${className}`}>
            <div className={`${styles.imageArea} ${imageClassName}`}>
                {imageSrc ? (
                    <img
                        src={imageSrc}
                        alt={imageAlt}
                        className={styles.image}/>
                ): (
                    <div className={`${styles.placeholder}`}>
                        이미지
                    </div>
                )}

                {overlay && (
                    <div className={styles.overlay}>
                        {overlay}
                    </div>
                )}
            </div>

            <div className={`${styles.body} flex-column`}>
                {children}
            </div>
        </article>
    )
}

export default ImageCard