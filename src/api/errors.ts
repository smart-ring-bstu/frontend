/** Ошибка от API с понятным пользователю текстом */
export class ApiError extends Error {
  status: number
  readonly fields: Record<string, string>

  constructor(message: string, status: number, fields: Record<string, string> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

export async function readProblem(response: Response) {
  if (!response.headers.get('Content-Type')?.includes('application/problem+json')) return null
  const problem: { detail?: unknown; fields?: unknown } | null = await response.json().catch(() => null)
  const detail = typeof problem?.detail === 'string' ? problem.detail.trim() : ''
  const fields: Record<string, string> = {}
  if (problem?.fields && typeof problem.fields === 'object') {
    for (const [field, message] of Object.entries(problem.fields)) {
      if (typeof message === 'string') fields[field] = message
    }
  }
  return { detail, fields }
}

export function getFieldErrors(error: unknown): Record<string, string> {
  return error instanceof ApiError ? error.fields : {}
}

/** Превращает любую ошибку в текст для пользователя */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message
  // fetch падает с TypeError, если сервер недоступен
  return 'Не удалось подключиться к серверу. Попробуйте позже.'
}
