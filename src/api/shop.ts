import { apiRequest } from './client'
import { ApiError } from './errors'
import type { Cart, CatalogVariant, CheckoutRequest, Order } from './types'

const SHOP_URL = '/api/v1'

async function checkShopResponse(response: Response) {
  if (response.ok) return

  if (response.headers.get('Content-Type')?.includes('application/problem+json')) {
    const problem: { detail?: unknown } | null = await response.json().catch(() => null)
    if (typeof problem?.detail === 'string' && problem.detail.trim()) {
      throw new ApiError(problem.detail, response.status)
    }
  }

  const messages: Record<number, string> = {
    400: 'Проверьте введённые данные',
    401: 'Войдите в аккаунт, чтобы продолжить',
    403: 'Не удалось подтвердить сессию. Повторите попытку',
    409: 'Корзина или наличие товара изменились. Проверьте заказ и повторите попытку',
  }
  throw new ApiError(messages[response.status] ?? 'Ошибка сервера, попробуйте позже', response.status)
}

export async function getCatalog(signal?: AbortSignal): Promise<CatalogVariant[]> {
  const response = await apiRequest(`${SHOP_URL}/catalog`, { signal, checkResponse: checkShopResponse })
  return response.json()
}

export async function getCart(signal?: AbortSignal): Promise<Cart> {
  const response = await apiRequest(`${SHOP_URL}/cart`, { signal, checkResponse: checkShopResponse })
  return response.json()
}

export async function putCartItem(variantId: number, quantity: number): Promise<Cart> {
  const response = await apiRequest(`${SHOP_URL}/cart/items/${variantId}`, {
    method: 'PUT', data: { quantity }, checkResponse: checkShopResponse,
  })
  return response.json()
}

export async function deleteCartItem(variantId: number): Promise<void> {
  await apiRequest(`${SHOP_URL}/cart/items/${variantId}`, { method: 'DELETE', checkResponse: checkShopResponse })
}

export async function createOrder(data: CheckoutRequest): Promise<Order> {
  const response = await apiRequest(`${SHOP_URL}/orders`, { method: 'POST', data, checkResponse: checkShopResponse })
  return response.json()
}

export async function getOrders(signal?: AbortSignal): Promise<Order[]> {
  const response = await apiRequest(`${SHOP_URL}/orders/me`, { signal, checkResponse: checkShopResponse })
  return response.json()
}
