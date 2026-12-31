import Button from '../../shared/components/Button/Button'
import PageMessage from './components/PageMessage/PageMessage'

/** 화면을 그리다 오류가 나면 React Router가 그 자리에 보여준다. 자세한 오류는 콘솔에 남는다. */
function ErrorPage() {
  return (
    <PageMessage
      title="화면을 보여주지 못했어요"
      description="잠시 뒤 다시 불러와 주세요. 계속 안 되면 홈에서 다시 시작해 주세요."
      action={<Button onClick={() => window.location.reload()}>다시 불러오기</Button>}
    />
  )
}

export default ErrorPage
