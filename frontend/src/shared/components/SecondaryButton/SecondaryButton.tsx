import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './SecondaryButton.module.css'

interface SecondaryButtonProps extends
ButtonHTMLAttributes<HTMLButtonElement>{
    children: ReactNode
    leftIcon?: ReactNode
}

function SecondaryButton({
    children,
    leftIcon,
    className='',
    type='button',
    ...props
}:SecondaryButtonProps) {
    return(
        <button 
            type={type}
            className={`${styles.button} ${className}`} {...props}
            >
                {leftIcon && (
                    <span className={styles.icon}>
                        {leftIcon}
                    </span>
                )}
                
                {children}
            </button>
    )
}

export default SecondaryButton