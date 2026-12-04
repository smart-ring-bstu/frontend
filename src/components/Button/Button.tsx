import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

/** Главная кнопка с градиентом (Войти, Создать аккаунт...) */
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean
  loadingText?: string
  fullWidth?: boolean // false — кнопка по ширине текста (как «Добавить в корзину»)
}

function Button({
  isLoading = false,
  loadingText = 'Подождите…',
  fullWidth = true,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const buttonClass = [styles.button, !fullWidth && styles.auto, className].filter(Boolean).join(' ')
  return (
    <button className={buttonClass} disabled={disabled || isLoading} {...props}>
      {isLoading ? loadingText : children}
    </button>
  )
}

export default Button
