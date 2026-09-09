import type {
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'

import styles from './PrimaryButton.module.css'

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode
}

function PrimaryButton({children, className='',type = 'button', ...props}: PrimaryButtonProps) {
    return(
        <button
            type={type}
            className={`${styles.button} ${className}`}
            {...props}
            >
            {children}
        </button>
    )
}

export default PrimaryButton