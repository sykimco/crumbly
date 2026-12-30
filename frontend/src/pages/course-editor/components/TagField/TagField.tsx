import { useId } from 'react'
import Button from '../../../../shared/components/Button/Button'
import Field from '../../../../shared/components/Field/Field'
import TagInput from '../../../../shared/components/TagInput/TagInput'
import styles from './TagField.module.css'

const MAX_TAGS = 5
const IDEAS = ['당일치기', '기차여행', '아이와함께', '주차편한', '오전출발']

interface TagFieldProps {
  tags: string[]
  onChange: (tags: string[]) => void
}

/** 코스 태그를 적거나 추천 태그를 눌러 넣는다. */
function TagField({ tags, onChange }: TagFieldProps) {
  const id = useId()
  const full = tags.length >= MAX_TAGS

  function add(tag: string) {
    if (!full && !tags.includes(tag)) onChange([...tags, tag])
  }

  return (
    <Field label="코스 태그" note={`${tags.length} / ${MAX_TAGS} · 선택`} htmlFor={id}>
      <TagInput
        id={id}
        label="코스 태그"
        tags={tags}
        full={full}
        maxLength={12}
        placeholder="태그를 적고 Enter"
        onAdd={add}
        onRemove={(tag) => onChange(tags.filter((item) => item !== tag))}
      />
      {!full && (
        <div className={styles.ideas}>
          <span className={styles.label}>추천 태그</span>
          {IDEAS.filter((idea) => !tags.includes(idea)).map((idea) => (
            <Button key={idea} variant="text" onClick={() => add(idea)}>#{idea}</Button>
          ))}
        </div>
      )}
    </Field>
  )
}

export default TagField
