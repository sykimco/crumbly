import { Link } from 'react-router'
import { adminImageUrl, getContentDetail } from '../../../../features/moderation/adminApi'
import ContentStateBadge from '../../../../features/moderation/components/ContentStateBadge/ContentStateBadge'
import HideButton from '../../../../features/moderation/components/HideButton/HideButton'
import { CONTENT_NAMES, contentKey, contentPath, REASONS } from '../../../../features/moderation/describe'
import type { ContentRef } from '../../../../features/moderation/types'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { describeAction, describeAdmin } from '../../../../shared/lib/adminLog'
import { formatDateTime } from '../../../../shared/lib/date'
import styles from './ContentPanel.module.css'

interface ContentPanelProps {
  target: ContentRef
  onChanged: () => void
}

/** 고른 글의 내용과 사진, 신고 이유, 처리 기록 */
function ContentPanel({ target, onChanged }: ContentPanelProps) {
  const { data, failed, setData } = useAsync((signal) => getContentDetail(target, signal), contentKey(target))

  if (!data) {
    return (
      <aside className={styles.panel} aria-label="고른 글 자세히">
        <PageStatus failed={failed} failedMessage="작성자가 지웠거나 비공개로 바꾼 글이에요." />
      </aside>
    )
  }

  const { content, commentCount, imageIds, reasons, logs } = data
  const reported = REASONS.filter(({ value }) => reasons[value])

  return (
    <aside className={styles.panel} aria-label="고른 글 자세히">
      <div className={styles.top}>
        <span className={styles.kind}>{CONTENT_NAMES[content.type].label}</span>
        <ContentStateBadge hidden={content.hidden} />
      </div>
      <h2 className={styles.title}>{content.title}</h2>
      <p className={styles.meta}>
        <Link to={`/admin/users/${content.author.userId}`} className={styles.author}>{content.author.nickname}</Link>
        {' · '}{formatDateTime(content.createdAt)} · 댓글 {commentCount}
      </p>
      {content.text && <p className={styles.text}>{content.text}</p>}
      {imageIds.length > 0 && (
        <ul className={styles.photos}>
          {imageIds.map((imageId, index) => (
            <li key={imageId}>
              <a href={adminImageUrl(imageId)} target="_blank" rel="noopener noreferrer">
                <img className={styles.photo} src={adminImageUrl(imageId)} alt={`글에 넣은 사진 ${index + 1}`} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      )}

      {content.reportCount > 0 && (
        <section>
          <h3 className={styles.heading}>신고 {content.reportCount}건</h3>
          <p className="muted">{reported.map(({ value, label }) => `${label} ${reasons[value]}`).join(' · ')}</p>
          <Link to="/admin/reports" className={styles.link}>신고 보기</Link>
        </section>
      )}

      <section>
        <h3 className={styles.heading}>처리 기록</h3>
        {logs.length === 0 && <p className="muted">아직 처리한 기록이 없어요.</p>}
        <ul className={styles.logs}>
          {logs.map((log) => (
            <li key={log.logId}>
              {formatDateTime(log.createdAt)} {describeAdmin(log.adminNickname)} · {[describeAction(log), log.reason].filter(Boolean).join(' · ')}
              {log.memo && <span className={styles.memo}>메모: {log.memo}</span>}
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.actions}>
        {!content.hidden && <ButtonLink variant="secondary" to={contentPath(content)} target="_blank">서비스에서 보기</ButtonLink>}
        <HideButton
          content={content}
          variant="primary"
          onChanged={() => {
            getContentDetail(target).then(setData, () => {})
            onChanged()
          }}
        />
      </div>
    </aside>
  )
}

export default ContentPanel
