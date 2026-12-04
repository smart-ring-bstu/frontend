import { ApiError } from './errors'
import type { AuthResponse, LoginRequest, RegisterRequest, User } from './types'

const AUTH_URL = '/api/auth'

function checkResponse(response: Response) {
  if (response.ok) return

  const messages: Record<number, string> = {
    400: 'Проверьте введённые данные',
    401: 'Неверный email или пароль',
    403: 'Не удалось подтвердить сессию. Повторите попытку',
    409: 'Пользователь с таким email уже зарегистрирован',
  }

  throw new ApiError(
    messages[response.status] ?? 'Ошибка сервера, попробуйте позже',
    response.status,
  )
}

async function post(path: string, data?: LoginRequest | RegisterRequest) {
  const csrfResponse = await fetch(`${AUTH_URL}/csrf`)
  checkResponse(csrfResponse)

  const csrf: { headerName: string; token: string } = await csrfResponse.json()

  const response = await fetch(`${AUTH_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      [csrf.headerName]: csrf.token,
    },
    body: data === undefined ? undefined : JSON.stringify(data),
  })

  checkResponse(response)
  return response
}

export async function login(data: LoginRequest): Promise<AuthResponse> {
  const response = await post('/login', data)
  return response.json()
}

export async function register(data: RegisterRequest): Promise<AuthResponse> {
  const response = await post('/register', data)
  return response.json()
}

export async function getCurrentUser(): Promise<User | null> {
  const response = await fetch(`${AUTH_URL}/me`)
  if (response.status === 401) return null

  checkResponse(response)
  const data: AuthResponse = await response.json()
  return data.user
}

export async function logout(): Promise<void> {
  await post('/logout')
}
