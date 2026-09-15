import type { ButtonHTMLAttributes } from 'react'
import styles from './MapMarker.module.css'

type MarketVariant = 
    | 'default'
    | 'active'
    | 'visited'

interface MapMarkerProps 
extends ButtonHTMLAttributes<HTMLButtonElement>{
    number: number
    variant?: MarketVariant
}
function MapMarker({
    number,
    variant='default',
    className='',
    ...props
}:MapMarkerProps){
    return(
        <button
            type="button"
            className={`${styles.marker} ${styles[variant]} ${className}`}
            aria-label={`${number}번째 장소`}
            {...props}
        >
            <span className={styles.number}>{number}</span>
        </button>
    )
}

export default MapMarker