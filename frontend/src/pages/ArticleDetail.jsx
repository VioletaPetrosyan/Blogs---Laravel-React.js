import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getArticle, createComment } from '../api'
import styles from './ArticleDetail.module.css'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [authorName, setAuthorName] = useState('')
  const [commentContent, setCommentContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  useEffect(() => {
    getArticle(id)
      .then(setArticle)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitError(null)
    setSubmitting(true)
    createComment(id, { author_name: authorName, content: commentContent })
      .then((newComment) => {
        setArticle((prev) => ({
          ...prev,
          comments: [...prev.comments, newComment],
        }))
        setAuthorName('')
        setCommentContent('')
      })
      .catch((e) => setSubmitError(e.message))
      .finally(() => setSubmitting(false))
  }

  if (loading) return <p className={styles.status}>Загрузка...</p>
  if (error) return <p className={styles.error}>{error}</p>
  if (!article) return null

  return (
    <article className={styles.article}>
      <Link to="/" className={styles.back}>← К списку статей</Link>
      <h1 className={styles.title}>{article.title}</h1>
      <time className={styles.date}>{formatDate(article.created_at)}</time>
      <div className={styles.content}>{article.content}</div>

      <section className={styles.commentsSection}>
        <h2 className={styles.commentsTitle}>Комментарии ({article.comments.length})</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            placeholder="Ваше имя"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
            className={styles.input}
          />
          <textarea
            placeholder="Текст комментария"
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            required
            rows={3}
            className={styles.textarea}
          />
          {submitError && <p className={styles.submitError}>{submitError}</p>}
          <button type="submit" disabled={submitting} className={styles.submit}>
            {submitting ? 'Отправка...' : 'Отправить'}
          </button>
        </form>

        <ul className={styles.commentList}>
          {article.comments.map((c) => (
            <li key={c.id} className={styles.comment}>
              <strong className={styles.commentAuthor}>{c.author_name}</strong>
              <time className={styles.commentDate}>{formatDate(c.created_at)}</time>
              <p className={styles.commentContent}>{c.content}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
