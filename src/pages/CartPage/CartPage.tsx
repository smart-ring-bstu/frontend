import { Link } from 'react-router-dom'
import { useState, type CSSProperties, type FormEvent, type InputHTMLAttributes } from 'react'

import { getErrorMessage, getFieldErrors } from '../../api/errors'
import type { CartItem, CheckoutRequest, Order } from '../../api/types'
import Button from '../../components/Button/Button'
import PageLayout from '../../components/PageLayout/PageLayout'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../hooks/useCart'
import { formatPrice, getRingColorName, RING_COLORS } from '../../utils/auring'
import { purchaseAuthPath } from '../../utils/purchaseReturn'
import { MAX_NAME_LENGTH, validateEmail, validatePhone } from '../../utils/validation'
import paymentCardImage from '../../assets/payment-card.png'
import paymentSbpImage from '../../assets/payment-sbp.png'

import './CartPage.css'

const CHECKOUT_FORM = 'checkout-form'

function validateCheckout({ contact, deliveryAddress }: CheckoutRequest) {
  const errors: Record<string, string> = {}
  if (!deliveryAddress.city) errors['deliveryAddress.city'] = 'Введите город'
  if (!deliveryAddress.street) errors['deliveryAddress.street'] = 'Введите улицу'
  if (!deliveryAddress.building) errors['deliveryAddress.building'] = 'Введите номер дома'
  if (!contact.name) errors['contact.name'] = 'Введите ФИО'
  const phoneError = validatePhone(contact.phone)
  if (phoneError) errors['contact.phone'] = phoneError
  const emailError = validateEmail(contact.email)
  if (emailError) errors['contact.email'] = emailError
  return errors
}

function CartPage() {
  const { user, isChecking } = useAuth()

  return (
    <PageLayout
      variant="catalog"
      longTitle
      title="Корзина"
      subtitle="Проверьте заказ и укажите адрес доставки."
    >
      {isChecking && <p role="status">Проверяем сессию…</p>}
      {!isChecking && user && <SignedInCart />}
      {!isChecking && !user && (
        <p>Чтобы открыть корзину и продолжить покупку, <Link to={purchaseAuthPath('/login', '/cart')}>войдите в аккаунт</Link>.</p>
      )}
    </PageLayout>
  )
}

function SignedInCart() {
  const { cart, loadError, isBusy, refresh, setQuantity, removeItem, checkout } = useCart()
  const [cartError, setCartError] = useState<string | null>(null)
  const [orderError, setOrderError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [order, setOrder] = useState<Order | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function changeItem(action: () => Promise<void>) {
    setCartError(null)
    try {
      await action()
    } catch (error) {
      setCartError(getErrorMessage(error))
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isBusy || isSubmitting || !cart?.items.length) return

    const fields = new FormData(event.currentTarget)
    const value = (name: string) => String(fields.get(name) ?? '').trim()
    const data: CheckoutRequest = {
      contact: { name: value('name'), phone: value('phone'), email: value('email') },
      deliveryAddress: {
        city: value('city'),
        street: value('street'),
        building: value('building'),
        entrance: value('entrance') || undefined,
        apartment: value('apartment') || undefined,
        office: value('office') || undefined,
      },
    }

    setOrderError(null)
    const errors = validateCheckout(data)
    setFieldErrors(errors)
    if (Object.keys(errors).length) return

    setIsSubmitting(true)
    try {
      setOrder(await checkout(data))
    } catch (error) {
      const validationErrors = getFieldErrors(error)
      setFieldErrors(validationErrors)
      if (!Object.keys(validationErrors).length) setOrderError(getErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  function fieldProps(path: string) {
    return {
      error: fieldErrors[path],
      readOnly: isSubmitting,
      onChange: () => setFieldErrors((previous) => ({ ...previous, [path]: '' })),
    }
  }

  if (order) {
    return (
      <section className="cart-product flex-col items-start!">
        <h2 role="status">Заказ №{order.id} оформлен</h2>
        <p>Итого {formatPrice(order.total)}</p>
        <Link to="/login">История покупок</Link>
      </section>
    )
  }

  if (!cart) {
    return loadError ? (
      <div className="grid gap-3">
        <p role="alert" className="cart-error">{loadError}</p>
        <Button type="button" fullWidth={false} onClick={() => void changeItem(refresh)} disabled={isBusy}>
          Повторить загрузку
        </Button>
      </div>
    ) : <p role="status">Загрузка корзины…</p>
  }

  const cartEmpty = cart.items.length === 0
  if (cartEmpty && !isSubmitting && !orderError) {
    return <p>Корзина пуста. <Link to="/catalog">Перейти в каталог</Link></p>
  }

  return (
    <div className="cart-layout">
      <div className="cart-left-column">
        <div className="grid gap-3">
          {cart.items.map((item) => (
            <CartProduct
              key={item.variantId}
              item={item}
              disabled={isBusy}
              onQuantityChange={(quantity) => void changeItem(() => setQuantity(item.variantId, quantity))}
              onRemove={() => void changeItem(() => removeItem(item.variantId))}
            />
          ))}
          {cartEmpty && <Link to="/catalog">Перейти в каталог</Link>}
        </div>
        {cartError && <p className="cart-error" role="alert">{cartError}</p>}

        <form id={CHECKOUT_FORM} className="cart-form" onSubmit={handleSubmit} noValidate>
          <section className="cart-form-section">
            <h3 className="cart-section-title">Доставка</h3>
            <div className="delivery-fields">
              <CheckoutField name="city" label="Город" maxLength={100} required {...fieldProps('deliveryAddress.city')} />
              <CheckoutField name="street" label="Улица" maxLength={200} required {...fieldProps('deliveryAddress.street')} />
              <CheckoutField name="building" label="Дом" maxLength={40} required {...fieldProps('deliveryAddress.building')} />
              <CheckoutField name="entrance" label="Подъезд" maxLength={20} {...fieldProps('deliveryAddress.entrance')} />
              <CheckoutField name="apartment" label="Квартира" maxLength={40} {...fieldProps('deliveryAddress.apartment')} />
              <CheckoutField name="office" label="Офис" maxLength={40} {...fieldProps('deliveryAddress.office')} />
            </div>
          </section>

          <section className="cart-form-section">
            <h3 className="cart-section-title">Контакты</h3>
            <div className="contact-fields">
              <CheckoutField name="name" label="ФИО" autoComplete="name" maxLength={MAX_NAME_LENGTH} required {...fieldProps('contact.name')} />
              <CheckoutField name="phone" type="tel" label="Номер телефона" autoComplete="tel" required {...fieldProps('contact.phone')} />
              <CheckoutField name="email" type="email" label="Электронная почта" autoComplete="email" required {...fieldProps('contact.email')} />
            </div>
          </section>

          <section className="cart-form-section payment-section">
            <p className="cart-section-title">Оплата пока недоступна</p>
            <div className="payment-methods">
              <button type="button" className="payment-method selected" disabled>
                <img src={paymentCardImage} alt="" />
                <span>Добавить карту</span>
              </button>
              <button type="button" className="payment-method" disabled>
                <img src={paymentSbpImage} alt="" />
                <span>Через СБП</span>
              </button>
            </div>
            <div className="bank-selection">
              <label htmlFor="cart-bank">Каким банком будете оплачивать?</label>
              <div className="bank-select-wrapper">
                <select id="cart-bank" disabled>
                  <option>Альфа</option>
                </select>
                <span className="bank-select-arrow">▼</span>
              </div>
            </div>
          </section>

          {orderError && <p className="cart-error" role="alert">{orderError}</p>}
        </form>
      </div>

      <aside className="cart-summary">
        <div className="summary-row">
          <span>Кольца</span>
          <span>{formatPrice(cart.total)}</span>
        </div>
        <div className="summary-row">
          <span>Доставка</span>
          <span>Бесплатно</span>
        </div>
        <div className="summary-divider" />
        <div className="summary-total">
          <span>Итого</span>
          <span>{formatPrice(cart.total)}</span>
        </div>
        <Button type="submit" form={CHECKOUT_FORM} className="summary-submit-button font-bold!" disabled={isBusy || cartEmpty} isLoading={isSubmitting} loadingText="Оформляем…">
          Оформить заказ
        </Button>
      </aside>
    </div>
  )
}

function CheckoutField({ label, error, ...props }: InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}) {
  const errorId = `checkout-${props.name}-error`
  return (
    <div>
      <input {...props} aria-label={label} placeholder={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <p id={errorId} className="cart-field-error" role="alert">{error}</p>}
    </div>
  )
}

function CartProduct({ item, disabled, onQuantityChange, onRemove }: {
  item: CartItem
  disabled: boolean
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}) {
  const color = RING_COLORS.find(({ id }) => id === item.color)
  const ringStyle = color ? { '--cart-ring-color': `var(--ring-${color.id})` } as CSSProperties : undefined

  return (
    <section className="cart-product">
      <div className="cart-product-image" aria-hidden="true">
        <div className="cart-ring" style={ringStyle}>
          <div className="cart-ring-inner" />
        </div>
      </div>
      <div className="cart-product-information">
        <div className="cart-product-description">
          <h2>Кольцо {item.model}, {getRingColorName(item.color)}</h2>
          <p>Размер {item.size} · {formatPrice(item.unitPrice)} за шт.</p>
          {item.quantity > item.availableQuantity && <p>На складе: {item.availableQuantity} шт.</p>}
          <div className="cart-quantity">
            <button
              type="button"
              disabled={disabled || item.quantity <= 1 || item.availableQuantity === 0}
              onClick={() => onQuantityChange(Math.min(item.quantity - 1, item.availableQuantity))}
              aria-label="Уменьшить количество"
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button type="button" disabled={disabled || item.quantity >= item.availableQuantity} onClick={() => onQuantityChange(item.quantity + 1)} aria-label="Увеличить количество">+</button>
          </div>
          <button type="button" className="cart-remove" disabled={disabled} onClick={onRemove}>Удалить</button>
        </div>
        <div className="cart-product-price">{formatPrice(item.lineTotal)}</div>
      </div>
    </section>
  )
}

export default CartPage
