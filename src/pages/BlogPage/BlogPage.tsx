import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../../components/PageLayout/PageLayout'
import { getBlogPosts, type BlogPost } from '../../api/blog'
import { getErrorMessage } from '../../api/errors'
import styles from './BlogPage.module.css'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(value))
}

function BlogPage() {
  const [articles, setArticles] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    getBlogPosts()
      .then((posts) => {
        if (active) setArticles(posts)
      })
      .catch((requestError: unknown) => {
        if (active) setError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <PageLayout
      variant="catalog"
      title="Блог"
      subtitle="Как работает кольцо и как им пользоваться."
    >
      <div className={styles.toolbar}>
        <p className={styles.count}>
          {articles.length > 0 ? `Статей: ${articles.length}` : 'Публикации AURING'}
        </p>
        <Link className={styles.manageButton} to="/blog/editor">
          Управление блогом
        </Link>
      </div>

      {isLoading && <p className={styles.notice}>Загружаем статьи…</p>}
      {error && <p className={styles.error} role="alert">{error}</p>}
      {!isLoading && !error && articles.length === 0 && (
        <p className={styles.notice}>Пока нет опубликованных статей.</p>
      )}

      {!isLoading && !error && articles.length > 0 && (
        <section className={styles.articles} aria-label="Статьи AURING">
          {articles.map((article) => (
            <article className={styles.card} key={article.id}>
              <div
                className={`${styles.cover} ${styles[`cover${article.coverStyle[0].toUpperCase()}${article.coverStyle.slice(1)}`]}`}
                aria-hidden="true"
              />
              <div className={styles.content}>
                <p className={styles.meta}>
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.createdAt}>{formatDate(article.createdAt)}</time>
                </p>
                <h2 className={styles.title}>{article.title}</h2>
                <p className={styles.description}>{article.summary}</p>
                <details className={styles.readMore}>
                  <summary>Читать статью</summary>
                  <p className={styles.articleText}>{article.content}</p>
                </details>
              </div>
            </article>
          ))}
        </section>
      )}
    </PageLayout>
  )
}

export default BlogPage
