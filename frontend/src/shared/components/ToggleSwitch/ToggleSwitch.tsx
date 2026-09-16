import styles from './ToggleSwitch.module.css'

type ToggleSwitchProps = {
    checked: boolean
    onChange: (checked: boolean) => void
    disabled?: boolean
    ariaLabel?: string
}

function ToggleSwitch({
    checked,
    onChange,
    disabled=false,
    ariaLabel='토글 스위치'
}: ToggleSwitchProps) {
    return(
        <button
            type='button'
            className={`${styles.toggle} ${checked ? styles.on : ''}`}
            disabled={disabled}
            onClick={()=>onChange(!checked)}
            aria-pressed={checked}
            aria-label={ariaLabel}
        >
            <span className={styles.thumb}/>
        </button>
    )
}

export default ToggleSwitch