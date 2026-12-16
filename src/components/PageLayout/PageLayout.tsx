import type { ReactNode } from 'react'
import Header from '../Header/Header'
import Footer, { type FooterLinks } from '../Footer/Footer'
import styles from './PageLayout.module.css'

/*
  Каркас страницы, общий для всего сайта:
  мятная шапка (меню + большой заголовок) → контент → подвал.
  children — то, что мы кладём «внутрь» компонента между <PageLayout>...</PageLayout>.
*/
interface PageLayoutProps {
  title?: string
  subtitle?: string
  children: ReactNode
  variant?: 'default' | 'catalog'
  longTitle?: boolean
  footerLinks?: FooterLinks | null
}

function PageLayout({
  title,
  subtitle,
  children,
  variant = 'default',
  longTitle = false,
  footerLinks,
}: PageLayoutProps) {
  const isCatalog = variant === 'catalog'
  const container = 'mx-auto w-full max-w-280 px-6'
  const titleSize = longTitle
    ? 'text-[clamp(1.75rem,9vw,3.25rem)] leading-[1.15] wrap-anywhere sm:leading-15'
    : 'text-[52px] leading-15'

  return (
    <div className={isCatalog
      ? `${styles.catalogPage} flex min-h-screen w-full flex-col items-center bg-[#F1E3D3] pb-14 ${title ? 'gap-16' : 'gap-8 sm:gap-12'}`
      : styles.page}
    >
      <header className={isCatalog ? `w-full bg-(--bg-hero) ${title ? 'min-h-74' : ''}` : styles.hero}>
        <Header variant={variant} />
        {title && (
          <div className={isCatalog
            ? `${container} flex flex-col items-start gap-3.5 pt-8 pb-16`
            : `container ${styles.heroText}`}
          >
            <h1 className={isCatalog
              ? `font-['Unbounded'] font-medium text-[#F1E3D3] ${titleSize}`
              : styles.title}
            >
              {title}
            </h1>
            {subtitle && (
              <p className={isCatalog ? 'max-w-140 text-[17px] leading-6.75' : styles.subtitle}>
                {subtitle}
              </p>
            )}
          </div>
        )}
      </header>

      <main className={isCatalog ? `${container} grow` : `container ${styles.main}`}>
        {children}
      </main>

      <Footer variant={variant} links={footerLinks} />
    </div>
  )
}

export default PageLayout
