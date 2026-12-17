import { Link } from 'react-router-dom'
import { DOCUMENTS } from '../../utils/documents'
import styles from './Footer.module.css'

interface FooterProps {
  variant?: 'default' | 'catalog'
}

function Footer({ variant = 'default' }: FooterProps) {
  const year = new Date().getFullYear()
  const isCatalog = variant === 'catalog'

  return (
    <footer className={isCatalog ? 'w-full' : styles.footer}>
      <div className={isCatalog
        ? 'mx-auto flex w-full max-w-280 flex-wrap items-center justify-between gap-4 px-6 pt-16 text-[14px] leading-5.5 text-[#5A5C86]'
        : `container ${styles.inner}`}
      >
        <span>© {year} AURING</span>
        <nav
          className={isCatalog
            ? 'flex flex-wrap items-center gap-1.5 [&_a]:text-inherit! [&_a:hover]:underline'
            : styles.links}
          aria-label="Документы"
        >
          <Link to="/privacy">{DOCUMENTS['/privacy']}</Link>
          <span aria-hidden="true">·</span>
          <Link to="/returns">{DOCUMENTS['/returns']}</Link>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
