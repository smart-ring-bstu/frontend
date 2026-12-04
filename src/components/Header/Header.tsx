
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo/Logo'
import styles from './Header.module.css'

const NAV_LINKS = [
  { label: 'Каталог', to: '/catalog' },
  { label: 'Приложение', to: '/app' },
  { label: 'Блог', to: '/blog' },
  { label: 'О компании', to: '/about' },
]

interface HeaderProps {
  cartCount?: number
}

function Header({ cartCount = 0 }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
      <div className={styles.header}>
        <div className={`container ${styles.bar}`}>
          <Link
              to="/catalog"
              className={styles.brand}
              aria-label="AURING — на главную"
          >
            <Logo />
            <span>AURING</span>
          </Link>

          <nav className={styles.nav} aria-label="Основное меню">
            {NAV_LINKS.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link
                to="/login"
                className={`${styles.pill} ${styles.pillOutline} ${styles.loginButton}`}
            >
              Войти
            </Link>

            <Link to="/cart" className={`${styles.pill} ${styles.pillAccent}`}>
              Корзина{cartCount > 0 && ` (${cartCount})`}
            </Link>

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
                  <Link key={link.to} to={link.to} onClick={closeMenu}>
                    {link.label}
                  </Link>
              ))}

              <Link
                  to="/login"
                  className={styles.mobileLogin}
                  onClick={closeMenu}
              >
                Войти
              </Link>
            </nav>
        )}
      </div>
  )
}

export default Header
