const API_BASE = '/api'

export async function getArticles() {
  const res = await fetch(`${API_BASE}/articles`)
  if (!res.ok) throw new Error('Не удалось загрузить статьи')
  return res.json()
}

export async function getArticle(id) {
  const res = await fetch(`${API_BASE}/articles/${id}`)
  if (!res.ok) throw new Error('Статья не найдена')
  return res.json()
}

export async function createArticle(data) {
  const res = await fetch(`${API_BASE}/articles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.errors ? JSON.stringify(err.errors) : 'Ошибка создания статьи')
  }
  return res.json()
}

export async function createComment(articleId, data) {
  const res = await fetch(`${API_BASE}/articles/${articleId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.errors ? JSON.stringify(err.errors) : 'Ошибка добавления комментария')
  }
  return res.json()
}
