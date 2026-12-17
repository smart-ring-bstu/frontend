import { apiRequest } from './client'
import { ApiError, readProblem } from './errors'

export async function sendFeedback(data: { name: string; email: string; message: string }) {
  await apiRequest('/api/v1/feedback', {
    method: 'POST',
    data,
    checkResponse: async (response) => {
      if (response.status === 201) return
      const problem = await readProblem(response)
      throw new ApiError(
        problem?.detail || 'Не удалось отправить сообщение. Попробуйте позже.',
        response.status,
        problem?.fields,
      )
    },
  })
}
