import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo, { CatalogLogo } from '../Logo/Logo'
import styles from './Header.module.css'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../hooks/useCart'

const NAV_LINKS = [
  { label: 'Каталог', to: '/catalog' },
  { label: 'Приложение', to: '/app' },
  { label: 'Блог', to: '/blog' },
  { label: 'О компании', to: '/about' },
]

interface HeaderProps {
  variant?: 'default' | 'catalog'
  brandTo?: string
}

function Header({ variant = 'default', brandTo = '/' }: HeaderProps) {
  const { user } = useAuth()
  const accountLabel = user ? 'Аккаунт' : 'Войти'
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)
  const isCatalog = variant === 'catalog'
  const catalogPill = 'flex h-10.5 items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-[15px] leading-5 font-bold'

  return (
      <div className={styles.header}>
        <div className={isCatalog
          ? 'mx-auto flex min-h-24.5 w-full max-w-280 flex-wrap items-center justify-between gap-4 px-6 py-4 lg:grid lg:grid-cols-[1fr_auto_1fr]'
          : `container ${styles.bar}`}
        >
          <Link
              to={brandTo}
              className={isCatalog
                ? "flex h-12.5 items-center gap-2.5 justify-self-start font-['Unbounded'] text-[32px] leading-10 font-semibold text-[#F1E3D3]!"
                : styles.brand}
              aria-label="AURING — на главную"
          >
            {isCatalog ? <CatalogLogo /> : <Logo />}
            <span>AURING</span>
          </Link>

          <nav
            className={isCatalog
              ? 'hidden items-center gap-5 whitespace-nowrap text-[24px] leading-6 text-[#F1E3D3] lg:flex min-[1100px]:gap-9'
              : styles.nav}
            aria-label="Основное меню"
          >
            {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  className={isCatalog
                    ? 'py-1 text-inherit! opacity-80 transition-opacity last:opacity-100 hover:opacity-100 last:hover:opacity-80'
                    : undefined}
                >
                  {link.label}
                </NavLink>
            ))}
          </nav>

          <div className={isCatalog ? 'ml-auto flex items-center gap-2.5 justify-self-end' : styles.actions}>
            <Link
                to="/login"
                className={isCatalog
                  ? `${catalogPill} ${styles.loginButton} border border-[#F1E3D3] text-[#F1E3D3]!`
                  : `${styles.pill} ${styles.pillOutline} ${styles.loginButton}`}
            >
              {accountLabel}
            </Link>

            <CartLink
              className={isCatalog
                ? `${catalogPill} bg-linear-to-r from-(--color-can-can) to-(--color-peach) text-white! transition-opacity hover:opacity-95`
                : `${styles.pill} ${styles.pillAccent}`}
            />

            <button
                type="button"
                className={styles.burger}
                aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {isMenuOpen && (
            <nav
                id="mobile-menu"
                className={`container ${styles.mobileMenu}`}
                aria-label="Меню"
            >
              {NAV_LINKS.map((link) => (
                  <NavLink key={link.to} to={link.to} end onClick={closeMenu}>
                    {link.label}
                  </NavLink>
              ))}

              <Link
                  to="/login"
                  className={styles.mobileLogin}
                  onClick={closeMenu}
              >
                {accountLabel}
              </Link>
            </nav>
        )}
      </div>
  )
}

function CartLink({ className }: { className: string }) {
  const { cart } = useCart()
  const count = cart?.items.reduce((total, item) => total + item.quantity, 0) ?? 0
  return <Link to="/cart" className={className}>Корзина{count > 0 && ` (${count})`}</Link>
}

export default Header
