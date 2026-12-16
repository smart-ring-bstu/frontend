import { apiRequest } from './client'
import { ApiError } from './errors'

export type BlogCoverStyle = 'rose' | 'mint' | 'blue'

export interface BlogPost {
  id: number
  authorId: number | null
  authorName: string | null
  title: string
  category: string
  summary: string
  content: string
  coverStyle: BlogCoverStyle
  createdAt: string
  updatedAt: string
}

export interface BlogPostInput {
  title: string
  category: string
  summary: string
  content: string
  coverStyle: BlogCoverStyle
}

const BLOG_URL = '/api/v1/blog'

function checkResponse(response: Response) {
  if (response.ok) return

  const messages: Record<number, string> = {
    400: 'Проверьте заполнение полей статьи.',
    401: 'Для этого действия необходимо войти в аккаунт.',
    403: 'Управление блогом доступно только разработчикам.',
    404: 'Статья не найдена.',
  }

  throw new ApiError(messages[response.status] ?? 'Не удалось выполнить запрос. Попробуйте позже.', response.status)
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const response = await apiRequest(BLOG_URL, { checkResponse })
  return response.json()
}

export async function getBlogPost(id: number, signal: AbortSignal): Promise<BlogPost> {
  const response = await apiRequest(`${BLOG_URL}/${id}`, { signal, checkResponse })
  return response.json()
}

export async function createBlogPost(data: BlogPostInput): Promise<BlogPost> {
  const response = await apiRequest(BLOG_URL, { method: 'POST', data, checkResponse })
  return response.json()
}

export async function updateBlogPost(id: number, data: BlogPostInput): Promise<BlogPost> {
  const response = await apiRequest(`${BLOG_URL}/${id}`, { method: 'PUT', data, checkResponse })
  return response.json()
}

export async function deleteBlogPost(id: number): Promise<void> {
  await apiRequest(`${BLOG_URL}/${id}`, { method: 'DELETE', checkResponse })
}
