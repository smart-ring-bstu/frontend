import PageLayout from '../../components/PageLayout/PageLayout'
import styles from './BlogPage.module.css'

const articles = [
  {
    id: 'pulse',
    category: 'Технологии',
    date: '12 октября',
    title: 'Как кольцо считает пульс',
    description: 'Датчик на пальце читает сигнал точнее, чем на запястье.',
    coverClass: 'coverRose',
  },
  {
    id: 'size',
    category: 'Советы',
    date: '28 сентября',
    title: 'Как подобрать размер кольца',
    description: 'Три простых способа измерить палец дома.',
    coverClass: 'coverMint',
  },
  {
    id: 'payment',
    category: 'Технологии',
    date: '5 сентября',
    title: 'Оплата касанием: как это работает',
    description: 'Что происходит, когда вы подносите кольцо к терминалу.',
    coverClass: 'coverBlue',
  },
] as const

function BlogPage() {
  return (
    <PageLayout variant="catalog" title="Блог" subtitle="Как работает кольцо и как им пользоваться.">
      <section className={styles.articles} aria-label="Статьи AURING">
        {articles.map((article) => (
          <article className={styles.card} key={article.id}>
            <div
              className={`${styles.cover} ${styles[article.coverClass]}`}
              aria-hidden="true"
            />

            <div className={styles.content}>
              <p className={styles.meta}>
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <time>{article.date}</time>
              </p>

              <h2 className={styles.title}>{article.title}</h2>
              <p className={styles.description}>{article.description}</p>
            </div>
          </article>
        ))}
      </section>
    </PageLayout>
  )
}

export default BlogPage
