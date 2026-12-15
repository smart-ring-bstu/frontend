import { ApiError } from './errors'

const AUTH_URL = '/api/auth'

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: object
  signal?: AbortSignal
  checkResponse: (response: Response) => void | Promise<void>
}

export async function apiRequest(path: string, { method = 'GET', data, signal, checkResponse }: RequestOptions) {
  const headers = new Headers()

  if (method !== 'GET') {
    const response = await fetch(`${AUTH_URL}/csrf`, { credentials: 'same-origin', cache: 'no-store', signal })
    if (!response.ok) {
      throw new ApiError('Не удалось подтвердить сессию. Повторите попытку', response.status)
    }
    const csrf: { headerName: string; token: string } = await response.json()
    headers.set(csrf.headerName, csrf.token)
  }

  if (data !== undefined) headers.set('Content-Type', 'application/json')

  const response = await fetch(path, {
    method,
    headers,
    body: data === undefined ? undefined : JSON.stringify(data),
    credentials: 'same-origin',
    signal,
  })
  await checkResponse(response)
  return response
}
