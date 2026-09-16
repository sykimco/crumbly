import SecondaryButton from '../../../../../shared/components/SecondaryButton/SecondaryButton'
import type { TransportType } from '../../types'
import styles from './TransportSelector.module.css'

type TransportSelectorProps = {
    value: TransportType
    onChange: (transport:TransportType) => void
}

const transportOptions : {
    value: TransportType
    label: string
    icon : string
}[] = [
    {
    value: 'WALK',
    label: '도보',
    icon: '🚶',
  },
  {
    value: 'TRANSIT',
    label: '대중교통',
    icon: '🚌',
  },
  {
    value: 'CAR',
    label: '자동차',
    icon: '🚗',
  },
]
function TransportSelector({
    value,
    onChange,
}: TransportSelectorProps) {
    return(
        <section 
            className={styles.section}
            aria-labelledby='transport-title'
            >
                <div className={styles.heading}>
                    <h2 id="transport-title">기본 이동수단
                    </h2>

                    <span 
                        className={styles.informationIcon}
                        title="선택한 이동수단은 모든 구간에 기본으로 적용됩니다."
                        aria-hidden='true'>
                            i
                        </span>
                </div>

                <div 
                    className={styles.options}
                    role='group'
                    aria-label='기본 이동수단 선택'
                    >
                        {
                            transportOptions.map((option)=>{
                                const isSelected = value === option.value

                                return(
                                    <SecondaryButton
                                        key={option.value}
                                        className={`${styles.option} ${isSelected ? styles.selected : ''
                                        }`}
                                        leftIcon={
                                            <span aria-hidden='true'>
                                                {option.icon}
                                            </span>
                                        }
                                        aria-pressed={isSelected
                                        }onClick={()=>onChange(option.value)}>
                                            {option.label}
                                        </SecondaryButton>
                                )
                            })
                        }
                    </div>

                    <p className={styles.description}>
                        선택한 이동수단이 모든 구간에 기본으로 적용됩니다. 구간별로 따로 변경할 수도 있어요.
                    </p>
            </section>
    )
}

export default TransportSelector