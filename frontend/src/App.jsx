import { Routes, Route, Link } from 'react-router-dom'
import ArticleList from './pages/ArticleList'
import ArticleDetail from './pages/ArticleDetail'
import AddArticle from './pages/AddArticle'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>Блог</Link>
        <nav>
          <Link to="/">Статьи</Link>
          <Link to="/articles/new">Новая статья</Link>
        </nav>
      </header>
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<ArticleList />} />
          <Route path="/articles/new" element={<AddArticle />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
