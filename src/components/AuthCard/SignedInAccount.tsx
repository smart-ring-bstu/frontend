import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { logout } from '../../api/auth'
import { getErrorMessage } from '../../api/errors'
import type { User } from '../../api/types'
import { useAuth } from '../../hooks/useAuth'
import Button from '../Button/Button'
import PageLayout from '../PageLayout/PageLayout'
import OrderHistory from './OrderHistory'

export default function SignedInAccount({ user }: { user: User }) {
  const { setUser } = useAuth()
  const navigate = useNavigate()
  const [isLeaving, setIsLeaving] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)
  const initial = Array.from(user.name.trim())[0]?.toLocaleUpperCase('ru') ?? 'A'

  async function handleLogout() {
    setLogoutError(null)
    setIsLeaving(true)

    try {
      await logout()
      setUser(null)
      navigate('/login', { replace: true })
    } catch (error) {
      setLogoutError(getErrorMessage(error))
    } finally {
      setIsLeaving(false)
    }
  }

  return (
    <PageLayout variant="catalog" title="Аккаунт">
      <section
        aria-labelledby="account-name"
        className="mx-auto w-full max-w-115 rounded-(--radius-card) bg-(--bg-card) px-6 py-7 sm:px-9 sm:py-9"
      >
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="grid size-13 shrink-0 place-items-center rounded-full bg-(--bg-page) text-xl font-bold text-(--text-main)"
          >
            {initial}
          </span>

          <div className="min-w-0">
            <h2
              id="account-name"
              className="wrap-anywhere text-xl leading-tight font-semibold text-(--text-main)"
            >
              {user.name}
            </h2>
            <p className="mt-1 wrap-anywhere text-sm text-(--text-muted)">
              {user.email}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 border-t border-(--text-main)/10 pt-5">
          {logoutError && (
            <p role="alert" className="text-sm leading-5 text-(--color-error)">
              {logoutError}
            </p>
          )}

          <Button
            type="button"
            onClick={handleLogout}
            isLoading={isLeaving}
            loadingText="Выходим…"
          >
            Выйти из аккаунта
          </Button>
        </div>
      </section>
      <OrderHistory key={user.id} />
    </PageLayout>
  )
}
