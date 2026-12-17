import { apiRequest } from './client'
import { ApiError, readProblem } from './errors'
import type { AuthResponse, LoginRequest, RegisterRequest, User } from './types'

const AUTH_URL = '/api/auth'

async function checkResponse(response: Response) {
  if (response.ok) return

  const messages: Record<number, string> = {
    400: 'Проверьте введённые данные',
    401: 'Неверный email или пароль',
    403: 'Не удалось подтвердить сессию. Повторите попытку',
    409: 'Пользователь с таким email уже зарегистрирован',
    429: 'Слишком много попыток входа. Попробуйте позже.',
  }

  const problem = await readProblem(response)
  const fields = response.status === 409 ? { email: messages[409] } : problem?.fields
  throw new ApiError(
    messages[response.status] ?? 'Ошибка сервера, попробуйте позже',
    response.status,
    fields,
  )
}

function post(path: string, data?: LoginRequest | RegisterRequest) {
  return apiRequest(`${AUTH_URL}${path}`, { method: 'POST', data, checkResponse })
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
  const response = await apiRequest(`${AUTH_URL}/me`, {
    checkResponse: (result) => {
      if (result.status !== 401) return checkResponse(result)
    },
  })
  if (response.status === 401) return null

  const data: AuthResponse = await response.json()
  return data.user
}

export async function logout(): Promise<void> {
  await post('/logout')
}
