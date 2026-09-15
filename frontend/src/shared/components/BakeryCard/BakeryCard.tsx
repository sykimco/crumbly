import type { ReactNode } from 'react'
import styles from './BakeryCard.module.css'

type BakeryCardProps = {
    image: string
    name: string
    description: string
    address?: string
    openingHours?: string

    titleExtra?: ReactNode
    children: ReactNode
    className?: string
}

function BakeryCard({
    image,
    name,
    description,
    address,
    openingHours,
    children,
    titleExtra,
    className
}: BakeryCardProps){ 
    return(
        <article className={`${styles.card} ${className ?? ''}`}>
            <img
                className={styles.image}
                src={image}
                alt={name}
            />

            
            <div className={styles.content}>
                <div className={styles.title}>
                <h3>{name}</h3>
                {titleExtra}
            </div>
              

                <p className={styles.description}>
                    {description}
                </p>

                <div className={styles.info}>
                    {address && (
                        <span>
                            {address}
                        </span>
                    )}

                    {openingHours && (
                        <span>
                            {openingHours}
                        </span>
                    )}
                </div>
            </div>

            {children && (
                <div className={styles.extra}>
                    {children}
                </div>
            )}
        </article>
      
    )
}

export default BakeryCard