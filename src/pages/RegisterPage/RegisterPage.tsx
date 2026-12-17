import { useState } from 'react'
import type { FormEvent } from 'react'
import { register } from '../../api/auth'
import { getErrorMessage, getFieldErrors } from '../../api/errors'
import { useAuth } from '../../hooks/useAuth'
import { MAX_NAME_LENGTH, MIN_PASSWORD_LENGTH, normalizeEmail, validateEmail, validatePassword } from '../../utils/validation'
import { DOCUMENTS } from '../../utils/documents'
import PageLayout from '../../components/PageLayout/PageLayout'
import AuthCard from '../../components/AuthCard/AuthCard'
import TextField from '../../components/TextField/TextField'
import Button from '../../components/Button/Button'
import styles from '../authForm.module.css'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { getPurchaseReturn, purchaseAuthPath } from '../../utils/purchaseReturn'
import SignedInAccount from '../../components/AuthCard/SignedInAccount'

type Field = 'name' | 'email' | 'password' | 'passwordRepeat' | 'agree'
type FieldErrors = Partial<Record<Field, string>>

function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordRepeat, setPasswordRepeat] = useState('')
  const [agree, setAgree] = useState(false)

  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { user, setUser, isChecking, sessionError } = useAuth()
  const [search] = useSearchParams()
  const returnTo = getPurchaseReturn(search)

  function validate(): FieldErrors {
    const result: FieldErrors = {}
    const normalizedName = name.trim()
    if (!normalizedName) result.name = 'Введите имя'
    else if (normalizedName.length > MAX_NAME_LENGTH) {
      result.name = `Имя — не длиннее ${MAX_NAME_LENGTH} символов`
    }
    const emailError = validateEmail(normalizeEmail(email))
    if (emailError) result.email = emailError
    const passwordError = validatePassword(password, MIN_PASSWORD_LENGTH)
    if (passwordError) result.password = passwordError
    if (passwordRepeat !== password) result.passwordRepeat = 'Пароли не совпадают'
    if (!agree) result.agree = 'Нужно согласие с условиями'
    return result
  }

  function clearError(field: Field) {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validate()
    setErrors(validationErrors)
    setFormError(null)
    if (Object.keys(validationErrors).length > 0) return

    setIsLoading(true)
    try {
      const response = await register({ name: name.trim(), email: normalizeEmail(email), password })
      setPassword('')
      setPasswordRepeat('')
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
    <PageLayout variant="catalog" longTitle title="Регистрация" subtitle="Создайте аккаунт за минуту.">
      <AuthCard
        title="Создайте аккаунт"
        subtitle="Сохраните адрес, следите за заказом и управляйте кольцом."
      >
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
                label="Имя"
                autoComplete="given-name"
                placeholder="Как к вам обращаться"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  clearError('name')
                }}
                error={errors.name}
                disabled={isLoading}
              />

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
                autoComplete="new-password"
                placeholder={`Не короче ${MIN_PASSWORD_LENGTH} символов`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  clearError('password')
                }}
                error={errors.password}
                disabled={isLoading}
              />

              <TextField
                label="Повторите пароль"
                type="password"
                autoComplete="new-password"
                placeholder="Ещё раз пароль"
                value={passwordRepeat}
                onChange={(e) => {
                  setPasswordRepeat(e.target.value)
                  clearError('passwordRepeat')
                }}
                error={errors.passwordRepeat}
                disabled={isLoading}
              />

              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => {
                    setAgree(e.target.checked)
                    clearError('agree')
                  }}
                  disabled={isLoading}
                />
                <span>Я согласен с условиями и политикой конфиденциальности</span>
              </label>
              <p className={styles.switch}>
                {Object.entries(DOCUMENTS).map(([path, title]) => (
                  <Link key={path} to={path} target="_blank" rel="noopener" className="block">{title}</Link>
                ))}
              </p>
              {errors.agree && <p className={styles.fieldError}>{errors.agree}</p>}

              {formError && (
                <p className={styles.formError} role="alert">
                  {formError}
                </p>
              )}

              <Button type="submit" className="font-bold!" isLoading={isLoading} loadingText="Создаём…">
                Создать аккаунт
              </Button>
            </form>

            <p className={styles.switch}>
              Уже есть аккаунт? <Link to={purchaseAuthPath('/login', returnTo)}>Войти</Link>
            </p>
          </>
        )}
      </AuthCard>
    </PageLayout>
  )
}

export default RegisterPage
