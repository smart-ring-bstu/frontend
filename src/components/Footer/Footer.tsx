import styles from './Footer.module.css'

export interface FooterLinks {
  privacy: string
  returns: string
}

const defaultLinks: FooterLinks = { privacy: '#/privacy', returns: '#/returns' }

interface FooterProps {
  variant?: 'default' | 'catalog'
  links?: FooterLinks | null
}

function Footer({ variant = 'default', links = defaultLinks }: FooterProps) {
  const year = new Date().getFullYear()
  const isCatalog = variant === 'catalog'
  const Documents = links ? 'nav' : 'div'
  const Document = links ? 'a' : 'span'

  return (
    <footer className={isCatalog ? 'w-full' : styles.footer}>
      <div className={isCatalog
        ? 'mx-auto flex w-full max-w-280 flex-wrap items-center justify-between gap-4 px-6 pt-16 text-[14px] leading-5.5 text-[#5A5C86]'
        : `container ${styles.inner}`}
      >
        <span>© {year} AURING</span>
        <Documents
          className={isCatalog
            ? 'flex flex-wrap items-center gap-1.5 [&_a]:text-inherit! [&_a:hover]:underline'
            : styles.links}
          aria-label={links ? 'Документы' : undefined}
        >
          <Document href={links?.privacy}>Политика конфиденциальности</Document>
          <span aria-hidden="true">·</span>
          <Document href={links?.returns}>Условия возврата</Document>
        </Documents>
      </div>
    </footer>
  )
}

export default Footer
