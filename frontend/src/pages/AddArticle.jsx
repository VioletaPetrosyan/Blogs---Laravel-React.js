import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createArticle } from '../api'
import styles from './AddArticle.module.css'

export default function AddArticle() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    createArticle({ title, content })
      .then((article) => navigate(`/articles/${article.id}`))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  return (
    <div className={styles.wrap}>
      <Link to="/" className={styles.back}>← К списку статей</Link>
      <h1 className={styles.title}>Новая статья</h1>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Заголовок
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={255}
            placeholder="Введите заголовок"
            className={styles.input}
          />
        </label>
        <label className={styles.label}>
          Содержание
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={12}
            placeholder="Текст статьи"
            className={styles.textarea}
          />
        </label>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" disabled={loading} className={styles.submit}>
          {loading ? 'Сохранение...' : 'Опубликовать'}
        </button>
      </form>
    </div>
  )
}
