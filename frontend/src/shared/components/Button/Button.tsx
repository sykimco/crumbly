import type { ButtonHTMLAttributes } from 'react'
import { buttonClass, type ButtonLook } from './buttonClass'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonLook

function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />
}

export default Button
