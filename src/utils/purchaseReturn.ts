export function purchaseAuthPath(page: '/login' | '/register', returnTo: string | null) {
  if (!returnTo) return page
  return `${page}?${new URLSearchParams({ returnTo })}`
}

export function getPurchaseReturn(search: URLSearchParams) {
  const path = search.get('returnTo')
  if (path === '/cart' || path === '/product' || path?.startsWith('/product?')) return path
  return null
}
