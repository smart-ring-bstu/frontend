import { useState } from 'react'
import type { FormEvent } from 'react'
import { login } from '../../api/auth'
import { getErrorMessage, getFieldErrors } from '../../api/errors'
import { useAuth } from '../../hooks/useAuth'
import { normalizeEmail, validateEmail, validatePassword } from '../../utils/validation'
import PageLayout from '../../components/PageLayout/PageLayout'
import AuthCard from '../../components/AuthCard/AuthCard'
import TextField from '../../components/TextField/TextField'
import Button from '../../components/Button/Button'
import styles from '../authForm.module.css'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { getPurchaseReturn, purchaseAuthPath } from '../../utils/purchaseReturn'

import SignedInAccount from '../../components/AuthCard/SignedInAccount'

type Field = 'email' | 'password'
// Partial<Record<...>> = объект, где у каждого поля МОЖЕТ быть текст ошибки
type FieldErrors = Partial<Record<Field, string>>

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { user, setUser, isChecking, sessionError } = useAuth()
  const [search] = useSearchParams()
  const returnTo = getPurchaseReturn(search)

  function validate(): FieldErrors {
    const result: FieldErrors = {}
    const emailError = validateEmail(normalizeEmail(email))
    if (emailError) result.email = emailError
    const passwordError = validatePassword(password)
    if (passwordError) result.password = passwordError
    return result
  }

  // Когда пользователь начинает исправлять поле — убираем его ошибку
  function clearError(field: Field) {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // без этого браузер перезагрузит страницу

    const validationErrors = validate()
    setErrors(validationErrors)
    setFormError(null)
    if (Object.keys(validationErrors).length > 0) return

    setIsLoading(true)
    try {
      const response = await login({ email: normalizeEmail(email), password })
      setPassword('')
      setUser(response.user)
    } catch (error) {
      const fieldErrors = getFieldErrors(error)
      setErrors(fieldErrors)
      if (!Object.keys(fieldErrors).length) setFormError(getErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }
  if (user && !isChecking) {
    return returnTo ? <Navigate to={returnTo} replace /> : <SignedInAccount user={user} />
  }
  return (
    <PageLayout variant="catalog" title="Вход" subtitle="Войдите в аккаунт, чтобы продолжить.">
      <AuthCard title="С возвращением" subtitle="Войдите, чтобы видеть заказы и данные кольца.">
        {isChecking ? (
          <p role="status">Проверяем сессию…</p>
        ) : (
          <>
            {sessionError && (
              <p className={styles.formError} role="alert">
                {sessionError}
              </p>
            )}
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <TextField
                label="Электронная почта"
                type="email"
                autoComplete="email"
                placeholder="name@mail.ru"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  clearError('email')
                }}
                error={errors.email}
                disabled={isLoading}
              />

              <TextField
                label="Пароль"
                type="password"
                autoComplete="current-password"
                placeholder="Введите пароль"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  clearError('password')
                }}
                error={errors.password}
                disabled={isLoading}
              />

              {/* TODO: страницы восстановления пароля пока нет */}
                <span className={styles.forgot}>Забыли пароль?</span>
              {formError && (
                <p className={styles.formError} role="alert">
                  {formError}
                </p>
              )}

              <Button type="submit" className="font-bold!" isLoading={isLoading} loadingText="Входим…">
                Войти
              </Button>
            </form>

            <p className={styles.switch}>
                Нет аккаунта? <Link to={purchaseAuthPath('/register', returnTo)}>Зарегистрироваться</Link>
            </p>
          </>
        )}
      </AuthCard>
    </PageLayout>
  )
}

export default LoginPage
