import PersonRow from '../../../../features/user/components/PersonRow/PersonRow'
import type { UserProfile } from '../../../../features/user/types'
import EmptyState from '../../../../shared/components/EmptyState/EmptyState'
import styles from './PeopleList.module.css'

interface PeopleListProps {
  people: UserProfile[]
  emptyMessage: string
  onFollow: (userId: number, following: boolean) => void
}

function PeopleList({ people, emptyMessage, onFollow }: PeopleListProps) {
  if (people.length === 0) return <div className={styles.empty}><EmptyState message={emptyMessage} /></div>
  return (
    <ul className={styles.list}>
      {people.map((person) => (
        <PersonRow key={person.userId} person={person} onFollow={(following) => onFollow(person.userId, following)} />
      ))}
    </ul>
  )
}

export default PeopleList
