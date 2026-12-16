import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../../components/PageLayout/PageLayout'
import Button from '../../components/Button/Button'
import {
  createBlogPost,
  deleteBlogPost,
  getBlogPosts,
  updateBlogPost,
  type BlogCoverStyle,
  type BlogPost,
  type BlogPostInput,
} from '../../api/blog'
import { getErrorMessage } from '../../api/errors'
import { useAuth } from '../../hooks/useAuth'
import coverStyles from '../BlogPage/BlogCover.module.css'
import styles from './BlogEditorPage.module.css'

const EMPTY_FORM: BlogPostInput = {
  title: '',
  category: 'Технологии',
  summary: '',
  content: '',
  coverStyle: 'rose',
}

export default function BlogEditorPage() {
  const { user, isChecking, sessionError } = useAuth()

  if (isChecking) {
    return (
      <PageLayout variant="catalog" title="Управление блогом" longTitle>
        <p className={styles.notice} role="status">Проверяем авторизацию…</p>
      </PageLayout>
    )
  }

  if (user?.role !== 'DEVELOPER') {
    return (
      <PageLayout variant="catalog" title="Управление блогом" longTitle>
        <div className={styles.accessCard}>
          <h2>{sessionError ? 'Не удалось проверить доступ' : 'Доступ только для разработчиков'}</h2>
          {sessionError && <p role="alert">{sessionError}</p>}
          {!user && !sessionError ? (
            <Link className={styles.primaryLink} to="/login">Войти в аккаунт</Link>
          ) : (
            <Link className={styles.primaryLink} to="/blog">Вернуться в блог</Link>
          )}
        </div>
      </PageLayout>
    )
  }

  return <BlogEditor key={user.id} userName={user.name} />
}

function BlogEditor({ userName }: { userName: string }) {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [form, setForm] = useState<BlogPostInput>(EMPTY_FORM)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [listError, setListError] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    getBlogPosts()
      .then((data) => {
        if (active) setPosts(data)
      })
      .catch((requestError: unknown) => {
        if (active) setListError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  function changeField<K extends keyof BlogPostInput>(field: K, value: BlogPostInput[K]) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function startEditing(post: BlogPost) {
    setEditingId(post.id)
    setForm({
      title: post.title,
      category: post.category,
      summary: post.summary,
      content: post.content,
      coverStyle: post.coverStyle,
    })
    setError(null)
    setSuccess(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setError(null)
    setSuccess(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isLoading || isSaving || deletingId !== null) return
    setIsSaving(true)
    setError(null)
    setSuccess(null)

    try {
      if (editingId === null) {
        const created = await createBlogPost(form)
        setPosts((current) => [created, ...current])
        setSuccess('Статья успешно создана.')
      } else {
        const updated = await updateBlogPost(editingId, form)
        setPosts((current) => current.map((post) => post.id === updated.id ? updated : post))
        setSuccess('Изменения сохранены.')
      }
      setEditingId(null)
      setForm(EMPTY_FORM)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(id: number) {
    if (isSaving || deletingId !== null) return
    if (!window.confirm('Удалить эту статью? Восстановить её будет нельзя.')) return

    setDeletingId(id)
    setError(null)
    setSuccess(null)
    try {
      await deleteBlogPost(id)
      setPosts((current) => current.filter((post) => post.id !== id))
      if (editingId === id) resetForm()
      setSuccess('Статья удалена.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <PageLayout variant="catalog" title="Управление блогом" longTitle subtitle="Создавайте новые статьи и обновляйте опубликованные материалы.">
      <div className={styles.topLine}>
        <Link to="/blog" className={styles.backLink}>← Вернуться в блог</Link>
        <span className={styles.userLabel}>Вы вошли как {userName}</span>
      </div>

      <div className={styles.editorGrid}>
        <section className={styles.formCard}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>{editingId === null ? 'НОВАЯ ПУБЛИКАЦИЯ' : 'РЕДАКТИРОВАНИЕ'}</p>
              <h2>{editingId === null ? 'Создать статью' : 'Изменить статью'}</h2>
            </div>
            {editingId !== null && (
              <button type="button" className={styles.cancelButton} onClick={resetForm}>Отмена</button>
            )}
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.field}>
              <span>Название статьи</span>
              <input
                value={form.title}
                onChange={(event) => changeField('title', event.target.value)}
                maxLength={180}
                placeholder="Например, Как работает AURING"
                required
              />
            </label>

            <div className={styles.twoColumns}>
              <label className={styles.field}>
                <span>Категория</span>
                <input
                  value={form.category}
                  onChange={(event) => changeField('category', event.target.value)}
                  maxLength={60}
                  placeholder="Технологии"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Цвет обложки</span>
                <select
                  value={form.coverStyle}
                  onChange={(event) => changeField('coverStyle', event.target.value as BlogCoverStyle)}
                >
                  <option value="rose">Розовый</option>
                  <option value="mint">Мятный</option>
                  <option value="blue">Синий</option>
                </select>
              </label>
            </div>

            <label className={styles.field}>
              <span>Краткое описание</span>
              <textarea
                value={form.summary}
                onChange={(event) => changeField('summary', event.target.value)}
                maxLength={400}
                rows={3}
                placeholder="Короткий текст, который будет показан в карточке блога"
                required
              />
              <small>{form.summary.length}/400 символов</small>
            </label>

            <label className={styles.field}>
              <span>Текст статьи</span>
              <textarea
                value={form.content}
                onChange={(event) => changeField('content', event.target.value)}
                maxLength={20000}
                rows={10}
                placeholder="Введите полный текст статьи…"
                required
              />
              <small>До 20 000 символов. Для нового абзаца нажмите Enter.</small>
            </label>

            {error && <p className={styles.error} role="alert">{error}</p>}
            {success && <p className={styles.success} role="status">{success}</p>}

            <Button type="submit" disabled={isLoading || deletingId !== null} isLoading={isSaving} loadingText="Сохраняем…">
              {editingId === null ? 'Опубликовать статью' : 'Сохранить изменения'}
            </Button>
          </form>
        </section>

        <section className={styles.postsSection}>
          <div className={styles.postsHeading}>
            <div>
              <p className={styles.eyebrow}>ПУБЛИКАЦИИ</p>
              <h2>Все статьи</h2>
            </div>
            <span className={styles.postCount}>{posts.length}</span>
          </div>

          {isLoading && <p className={styles.notice}>Загружаем список…</p>}
          {listError && <p className={styles.error} role="alert">{listError}</p>}
          {!isLoading && !listError && posts.length === 0 && <p className={styles.notice}>Статей пока нет. Создайте первую публикацию.</p>}

          <div className={styles.postList}>
            {posts.map((post) => (
              <article className={styles.postItem} key={post.id}>
                <div className={`${styles.postCover} ${coverStyles[post.coverStyle]}`} aria-hidden="true" />
                <div className={styles.postInfo}>
                  <span className={styles.postCategory}>{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>
                  <small>{post.authorName ?? 'AURING'} · {new Date(post.createdAt).toLocaleDateString('ru-RU')}</small>
                  <div className={styles.postActions}>
                    <button
                      type="button"
                      disabled={isSaving || deletingId !== null}
                      onClick={() => startEditing(post)}
                    >
                      Редактировать
                    </button>
                    <button
                      type="button"
                      className={styles.deleteButton}
                      disabled={isSaving || deletingId !== null}
                      onClick={() => void handleDelete(post.id)}
                    >
                      {deletingId === post.id ? 'Удаляем…' : 'Удалить'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  )
}
