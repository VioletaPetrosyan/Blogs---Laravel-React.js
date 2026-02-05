import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getArticles } from '../api'
import styles from './ArticleList.module.css'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function makeExcerpt(content, length = 200) {
  if (!content) return ''
  const plain = String(content).replace(/<[^>]+>/g, '')
  if (plain.length <= length) return plain
  return `${plain.slice(0, length).trimEnd()}…`
}

export default function ArticleList() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getArticles()
      .then(setArticles)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className={styles.status}>Загрузка...</p>
  if (error) return <p className={styles.error}>{error}</p>

  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Статьи</h1>
      <ul className={styles.list}>
        {articles.map((a) => (
          <li key={a.id} className={styles.item}>
            <Link to={`/articles/${a.id}`} className={styles.link}>
              <h2 className={styles.articleTitle}>{a.title}</h2>
              <time className={styles.date}>{formatDate(a.created_at)}</time>
              <p className={styles.excerpt}>{makeExcerpt(a.content)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
