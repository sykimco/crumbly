import type React from 'react'
import styles from './InfoCard.module.css'

type InfoCardProps = {
    icon?: React.ReactNode
    label: string
    value: string
}

function InfoCard({
    icon,label,value
}: InfoCardProps) {
    return(
        <div className={styles.courseInfoCard}>
            {icon &&
                <div className={styles.icon}>
                    {icon}
                </div>
            }
            

            <div className={styles.content}>
                <div className={styles.label}>
                    {label}
                </div>

                <strong className={styles.value}>
                    {value}
                </strong>
            </div>
        </div>
    )
}

export default InfoCard