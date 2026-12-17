import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getCatalog } from '../../api/shop'
import { getErrorMessage } from '../../api/errors'
import type { CatalogVariant, EngravingId } from '../../api/types'
import PageLayout from '../../components/PageLayout/PageLayout'
import Button from '../../components/Button/Button'
import { useApiData } from '../../hooks/useApiData'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../hooks/useCart'
import { AURING_MODEL, ENGRAVINGS, formatVariantPrice, getRingColorName, RING_COLORS, RING_SPECS } from '../../utils/auring'
import { purchaseAuthPath } from '../../utils/purchaseReturn'
import RingPreview from './RingPreview'
import styles from './ProductPage.module.css'

const TITLE = 'Смарт-кольцо'

function ProductPage() {
  const { data: catalog, error } = useApiData(getCatalog)

  if (!catalog) {
    return (
      <PageLayout variant="catalog" longTitle title={TITLE}>
        <p className={styles.status} role={error ? 'alert' : 'status'}>{error ?? 'Загрузка…'}</p>
      </PageLayout>
    )
  }

  return <ProductView variants={catalog.filter((variant) => variant.model === AURING_MODEL)} />
}

function ProductView({ variants }: { variants: CatalogVariant[] }) {
  const [search, setSearch] = useSearchParams()
  const [engravingId, setEngravingId] = useState<EngravingId>('none')

  const colorId = RING_COLORS.find(({ id }) => id === search.get('color'))?.id ?? 'brand'
  const size = search.get('size')
  const sizes = [...new Set(variants.map((variant) => variant.size))]
    .sort((a, b) => a.localeCompare(b, 'ru', { numeric: true }))
  const colorVariants = variants.filter((variant) => variant.color === colorId)
  const selectedVariant = colorVariants.find((variant) => variant.size === size)
  const available = selectedVariant?.availableQuantity ?? 0
  const matchingVariants = size === null ? colorVariants : colorVariants.filter((variant) => variant.size === size)
  const inStock = matchingVariants.some((variant) => variant.availableQuantity > 0)

  function changeSelection(field: 'color' | 'size', value: string) {
    const next = new URLSearchParams(search)
    next.set(field, value)
    setSearch(next, { replace: true })
  }

  return (
    <PageLayout variant="catalog" longTitle title={TITLE} subtitle="Платежи, пульс и связь с телефоном в тонком ободке.">
      <section className="grid min-w-0 items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <RingPreview
          colors={RING_COLORS}
          engravings={ENGRAVINGS}
          colorId={colorId}
          engravingId={engravingId}
          onColorChange={(color) => changeSelection('color', color)}
          onEngravingChange={setEngravingId}
        />

        <div className="flex min-w-0 flex-col rounded-(--radius-card) bg-(--bg-card) p-5 sm:p-8">
          <p className={styles.price}>{formatVariantPrice(matchingVariants)}</p>
          <p className={styles.status} aria-live="polite">
            {inStock ? (selectedVariant ? `В наличии: ${available} шт.` : 'В наличии') : 'Нет в наличии'}
          </p>
          <p className={styles.description}>
            Кольцо с NFC, Bluetooth, датчиком пульса и беспроводной зарядкой. Подставка в комплекте.
          </p>

          <div className={styles.sizeBlock}>
            <p className={styles.label} id="size-label">Размер</p>
            <div className={styles.sizes} role="radiogroup" aria-labelledby="size-label">
              {sizes.map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={value === size}
                  className={styles.size}
                  onClick={() => changeSelection('size', value)}
                >
                  {value}
                </button>
              ))}
            </div>
            {/* The size guide is seeded by V4__create_blog_posts.sql. */}
            <Link to="/blog/2" className={styles.sizeGuide}>
              Как подобрать размер
            </Link>
          </div>

          <AddToCart key={`${colorId}-${size}`} variant={selectedVariant} inStock={inStock} />

          <dl className={styles.specs}>
            {RING_SPECS.map((spec) => (
              <div key={spec.label} className={styles.spec}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </PageLayout>
  )
}

function AddToCart({ variant, inStock }: { variant: CatalogVariant | undefined; inStock: boolean }) {
  const navigate = useNavigate()
  const { user, isChecking } = useAuth()
  const { addItem, isBusy } = useCart()
  const [isAdding, setIsAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleAddToCart() {
    setAdded(false)
    if (!variant) {
      setError('Сначала выберите размер')
      return
    }

    if (!user) {
      const selection = new URLSearchParams({ color: variant.color, size: variant.size })
      navigate(purchaseAuthPath('/login', `/product?${selection}`))
      return
    }

    setError(null)
    setIsAdding(true)
    try {
      await addItem(variant.id)
      setAdded(true)
    } catch (error) {
      setError(getErrorMessage(error))
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className={styles.cart}>
      <Button
        type="button"
        fullWidth={false}
        onClick={handleAddToCart}
        disabled={isChecking || isBusy || !inStock}
        isLoading={isAdding}
        loadingText="Добавляем…"
      >
        {user || isChecking ? 'Добавить в корзину' : 'Войти и продолжить покупку'}
      </Button>
      <p className={error ? `${styles.message} ${styles.error}` : styles.message} aria-live="polite">
        {error}
        {added && variant && (
          <>Добавлено в корзину: размер {variant.size}, {getRingColorName(variant.color)} · <Link to="/cart">Перейти в корзину</Link></>
        )}
      </p>
    </div>
  )
}

export default ProductPage
