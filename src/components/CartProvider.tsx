import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ApiError, getErrorMessage } from '../api/errors'
import { createOrder, deleteCartItem, getCart, putCartItem } from '../api/shop'
import type { Cart, CheckoutRequest } from '../api/types'
import { useAuth } from '../hooks/useAuth'
import { CartContext } from '../hooks/useCart'

export default function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  return <CartSession key={user?.id ?? 'guest'} signedIn={user !== null}>{children}</CartSession>
}

function CartSession({ children, signedIn }: { children: ReactNode; signedIn: boolean }) {
  const [cart, storeCart] = useState<Cart | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isBusy, setIsBusy] = useState(signedIn)
  const busy = useRef(signedIn)

  useEffect(() => {
    if (!signedIn) return

    const controller = new AbortController()
    getCart(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) storeCart(result)
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          busy.current = false
          setIsBusy(false)
        }
      })

    return () => controller.abort()
  }, [signedIn])

  function updateCart(result: Cart) {
    storeCart(result)
    setLoadError(null)
  }

  async function loadCart() {
    setLoadError(null)
    try {
      updateCart(await getCart())
    } catch (error) {
      storeCart(null)
      setLoadError(getErrorMessage(error))
    }
  }

  async function run<T>(action: () => Promise<T>): Promise<T> {
    if (!signedIn) throw new ApiError('Войдите в аккаунт, чтобы продолжить', 401)
    if (busy.current) throw new ApiError('Дождитесь обновления корзины', 409)

    busy.current = true
    setIsBusy(true)
    try {
      return await action()
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        // Сохраняем исходное сообщение о конфликте даже при сбое повторной загрузки.
        const latest = await getCart().catch(() => null)
        if (latest) updateCart(latest)
      }
      throw error
    } finally {
      busy.current = false
      setIsBusy(false)
    }
  }

  function refresh() {
    return run(loadCart)
  }

  function addItem(variantId: number) {
    return run(async () => {
      const current = await getCart()
      updateCart(current)
      const quantity = current.items.find((item) => item.variantId === variantId)?.quantity ?? 0
      updateCart(await putCartItem(variantId, quantity + 1))
    })
  }

  function setQuantity(variantId: number, quantity: number) {
    return run(async () => updateCart(await putCartItem(variantId, quantity)))
  }

  function removeItem(variantId: number) {
    return run(async () => {
      await deleteCartItem(variantId)
      await loadCart()
    })
  }

  function checkout(data: CheckoutRequest) {
    return run(async () => {
      const order = await createOrder(data)
      updateCart({ items: [], total: 0 })
      return order
    })
  }

  return (
    <CartContext.Provider value={{ cart, loadError, isBusy, refresh, addItem, setQuantity, removeItem, checkout }}>
      {children}
    </CartContext.Provider>
  )
}
