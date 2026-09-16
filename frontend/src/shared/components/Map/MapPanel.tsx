import styles from './MapPanel.module.css'
import type { ReactNode } from "react"

type MapPanelProps = {
    children: ReactNode
    ariaLabel?: string
    className?: string
}

function MapPanel({
    children,
    ariaLabel = '지도 미리보기',
    className = ''
}:MapPanelProps) {
    return(
        <div 
            className={`${styles.mapPanel} ${className}`}
            aria-label={ariaLabel}
        >
          {children}
        </div>
    )
}

export default MapPanel