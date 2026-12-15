import type { CatalogVariant, EngravingOption, ProductSpec, RingColor } from '../api/types'

export const AURING_MODEL = 'AURING'

export const RING_COLORS: RingColor[] = [
  { id: 'brand', name: 'Фирменный градиент' },
  { id: 'rose', name: 'Розовый закат' },
  { id: 'mint', name: 'Мятный' },
  { id: 'sand', name: 'Песочный' },
]

export const ENGRAVINGS: EngravingOption[] = [
  { id: 'none', name: 'Без гравировки' },
  { id: 'photo', name: 'Гравировка по фото' },
  { id: 'custom', name: 'Своя надпись' },
]

export const RING_SPECS: ProductSpec[] = [
  { label: 'Датчики', value: 'пульс, температура, движение' },
  { label: 'Связь', value: 'Bluetooth, NFC' },
  { label: 'Работа без зарядки', value: 'до 7 дней' },
  { label: 'Водозащита', value: 'до 50 м' },
  { label: 'Комплект', value: 'кольцо, подставка, кабель' },
]

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatPrice(price: number) {
  return rubles.format(price)
}

export function formatVariantPrice(variants: CatalogVariant[]) {
  if (variants.length === 0) return '—'

  const available = variants.filter((variant) => variant.availableQuantity > 0)
  const prices = (available.length ? available : variants).map((variant) => variant.price)
  const minimum = Math.min(...prices)
  return `${prices.some((price) => price !== minimum) ? 'от ' : ''}${formatPrice(minimum)}`
}

export function getRingColorName(color: string) {
  return RING_COLORS.find(({ id }) => id === color)?.name ?? color
}
