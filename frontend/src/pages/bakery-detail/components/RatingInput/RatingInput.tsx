import starFilledIcon from '../../../../assets/icons/star-filled.svg'
import starIcon from '../../../../assets/icons/star.svg'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import styles from './RatingInput.module.css'

const SCORES = [1, 2, 3, 4, 5]

function RatingInput({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className={styles.input} role="group" aria-label="별점">
      {SCORES.map((score) => (
        <IconButton
          key={score}
          className={score <= value ? styles.on : ''}
          icon={score <= value ? starFilledIcon : starIcon}
          iconSize={28}
          label={`${score}점`}
          aria-pressed={score === value}
          onClick={() => onChange(score)}
        />
      ))}
      <span className={styles.text}>{value > 0 ? `${value}점` : '별점을 골라주세요'}</span>
    </div>
  )
}

export default RatingInput
