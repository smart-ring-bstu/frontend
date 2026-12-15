import { createContext, useContext } from 'react'
import type { Cart, CheckoutRequest, Order } from '../api/types'

export const CartContext = createContext<{
  cart: Cart | null
  loadError: string | null
  isBusy: boolean
  refresh: () => Promise<void>
  addItem: (variantId: number) => Promise<void>
  setQuantity: (variantId: number, quantity: number) => Promise<void>
  removeItem: (variantId: number) => Promise<void>
  checkout: (data: CheckoutRequest) => Promise<Order>
} | null>(null)

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used within CartProvider')
  return cart
}
