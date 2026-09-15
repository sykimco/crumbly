import type { ReactNode } from 'react'
import styles from './Badge.module.css'

type BadgeVariant = 
    | 'default'
    | 'active'
    | 'success'
    | 'disabled'

type BadgeProps = {
    content: string
    icon?: ReactNode
    variant?: BadgeVariant
}

function Badge({content, icon, variant = 'default',}:BadgeProps) {
    return(
        <div>
            <span className={`${styles.badge} ${styles[variant]}`}>
                {icon}
                {content}
            </span>
        </div>
    )
}

export default Badge