import { useCallback, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBlogPost } from '../../api/blog'
import { ApiError } from '../../api/errors'
import PageLayout from '../../components/PageLayout/PageLayout'
import { useApiData } from '../../hooks/useApiData'
import coverStyles from '../BlogPage/BlogCover.module.css'
import styles from './BlogArticlePage.module.css'

const publicationDate = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' })

function BlogArticle({ id }: { id: number | null }) {
  const loadArticle = useCallback(async (signal: AbortSignal) => {
    if (id === null) return { article: null }

    try {
      return { article: await getBlogPost(id, signal) }
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return { article: null }
      throw error
    }
  }, [id])
  const { data, error } = useApiData(loadArticle)
  const article = data?.article

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <PageLayout variant="catalog">
      <div className={styles.reader}>
        <Link to="/blog" className={styles.backLink}>← Вернуться в блог</Link>

        {!data && !error && <p className={styles.message} role="status">Загружаем статью…</p>}
        {error && <p className={`${styles.message} ${styles.error}`} role="alert">{error}</p>}
        {data && !article && (
          <section className={styles.message}>
            <h1>Статья не найдена</h1>
            <p>Публикация была удалена или ссылка устарела.</p>
          </section>
        )}

        {article && (
          <article className={styles.article}>
            <header>
              <p className={styles.category}>{article.category}</p>
              <h1 className={styles.title}>{article.title}</h1>
              <p className={styles.summary}>{article.summary}</p>
              <p className={styles.meta}>
                <span>{article.authorName ?? 'AURING'}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.createdAt}>{publicationDate.format(new Date(article.createdAt))}</time>
              </p>
            </header>
            <div className={`${styles.cover} ${coverStyles[article.coverStyle]}`} aria-hidden="true" />
            <div className={styles.body}>
              {article.content.split(/\r?\n(?:[^\S\r\n]*\r?\n)+/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        )}
      </div>
    </PageLayout>
  )
}

export default function BlogArticlePage() {
  const { articleId = '' } = useParams()
  const id = Number(articleId)

  return (
    <BlogArticle
      key={articleId}
      id={/^[1-9]\d*$/.test(articleId) && Number.isSafeInteger(id) ? id : null}
    />
  )
}
