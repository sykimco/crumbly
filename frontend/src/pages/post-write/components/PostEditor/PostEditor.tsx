import type { Editor } from '@tiptap/react'
import { useState } from 'react'
import CoverField from '../../../../features/editor/components/CoverField/CoverField'
import EditorBar from '../../../../features/editor/components/EditorBar/EditorBar'
import LeaveDialog from '../../../../features/editor/components/LeaveDialog/LeaveDialog'
import LinkForm from '../../../../features/editor/components/LinkForm/LinkForm'
import StoryField from '../../../../features/editor/components/StoryField/StoryField'
import TitleField from '../../../../features/editor/components/TitleField/TitleField'
import { useLeaveGuard } from '../../../../features/editor/useLeaveGuard'
import { MAX_LENGTH, useStory, useStoryEditor } from '../../../../features/editor/useStoryEditor'
import type { Post, PostInput } from '../../../../features/user/types'
import AttachBar from './AttachBar'
import AttachedList from './AttachedList'
import CoursePicker from './CoursePicker'
import { useAttachments, type CourseChoice } from './useAttachments'
import styles from './PostEditor.module.css'

interface PostEditorProps {
  /** 고칠 글. 없으면 새로 쓴다. */
  initial?: Post
  /** 글에 붙일 수 있는 코스 */
  courses: CourseChoice[]
  /** 저장하고 글 화면으로 간다. */
  onSubmit: (input: PostInput) => Promise<void>
  onCancel: () => void
}

const MAX_TITLE_LENGTH = 50
const EMPTY = { text: '', content: null }

/** 블로그처럼 화면 전체에 쓰는 글 편집기 */
function PostEditor(props: PostEditorProps) {
  const editor = useStoryEditor(props.initial ?? EMPTY, '어떤 빵을 만났나요? 사진과 함께 자유롭게 적어보세요.')
  return editor && <PostForm editor={editor} {...props} />
}

function PostForm({ editor, initial, courses, onSubmit, onCancel }: PostEditorProps & { editor: Editor }) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const story = useStory(editor, initial?.coverImageId ?? null)
  const attachments = useAttachments(initial)
  /** 글 아래에 붙일 것을 고르는 입력 */
  const [attaching, setAttaching] = useState<'link' | 'course' | null>(null)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const guard = useLeaveGuard(story.changed || attachments.changed || title !== (initial?.title ?? ''))

  const missing = findMissing(title, story.blank && attachments.empty)

  async function handleSubmit() {
    setSending(true)
    setFailed(false)
    try {
      guard.allow()
      await onSubmit({
        ...story.read(),
        title: title.trim(),
        links: attachments.links,
        courseId: attachments.course?.courseId ?? null,
      })
    } catch {
      guard.guard()
      setFailed(true)
      setSending(false)
    }
  }

  return (
    <>
      <div className={styles.paper}>
        <h1 className="sr-only">{initial ? '글 수정' : '글쓰기'}</h1>
        <TitleField label="제목" value={title} maxLength={MAX_TITLE_LENGTH} onChange={setTitle} onEnter={() => editor.commands.focus('start')} />
        <StoryField editor={editor} story={story} />

        <div className={styles.cover}>
          <CoverField
            imageId={story.coverImageId}
            hint="커뮤니티 목록의 카드에 나와요. 등록하지 않으면 식빵 그림이 나와요."
            onSelect={story.changeCover}
            onRemove={story.removeCover}
          />
        </div>

        <section className={styles.extra} aria-label="글에 붙이기">
          <div className={styles.extraTop}>
            <AttachBar attachments={attachments} onLink={() => setAttaching('link')} onCourse={() => setAttaching('course')} />
            <span className={styles.count}>{story.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()}</span>
          </div>
          {attaching === 'link' && (
            <LinkForm submitLabel="링크 붙이기" onSubmit={(url) => { attachments.addLink(url); setAttaching(null) }} onCancel={() => setAttaching(null)} />
          )}
          {attaching === 'course' && (
            <CoursePicker courses={courses} onSelect={(course) => { attachments.setCourse(course); setAttaching(null) }} onCancel={() => setAttaching(null)} />
          )}
          <AttachedList attachments={attachments} />
        </section>
      </div>

      <EditorBar
        story={story}
        title={title}
        heading={initial ? '글 수정' : '글쓰기'}
        summary={missing ?? '커뮤니티에 공개돼요.'}
        submitLabel={initial ? '저장하기' : '게시하기'}
        disabled={missing !== null || sending}
        failed={failed}
        onSubmit={handleSubmit}
        onCancel={onCancel}
      />
      <LeaveDialog guard={guard} />
    </>
  )
}

/** 게시하려면 더 필요한 것. 다 채웠으면 null */
function findMissing(title: string, empty: boolean) {
  if (!title.trim()) return '제목을 적으면 게시할 수 있어요.'
  if (empty) return '글이나 사진을 넣으면 게시할 수 있어요.'
  return null
}

export default PostEditor
