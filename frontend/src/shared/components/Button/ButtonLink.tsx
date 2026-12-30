import { Link, type LinkProps } from 'react-router'
import { buttonClass, type ButtonLook } from './buttonClass'

type ButtonLinkProps = LinkProps & ButtonLook

/** 버튼처럼 보이지만 다른 화면으로 이동하는 링크 */
function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClass({ variant, size, className })} {...props} />
}

export default ButtonLink
