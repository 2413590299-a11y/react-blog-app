import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { usePosts } from '../hooks/usePosts'
import { useFavorites } from '../context/FavoriteContext'
import BlogCard from '../components/BlogCard'

function FavoritesPage() {
  const { isLoading, error, articles } = usePosts()
  const { favoriteIds } = useFavorites()

  const favoriteArticles = useMemo(() => {
    return articles.filter(a => favoriteIds.includes(a.id))
  }, [articles, favoriteIds])

  if (isLoading) return <p className="status-msg">加载中...</p>
  if (error) return <p className="status-msg error">加载失败：{error}</p>

  return (
    <div>
      <h2 className="section-title">我的收藏</h2>

      {favoriteIds.length === 0 ? (
        <div className="empty-tip">
          <p>还没有收藏任何文章</p>
          <Link to="/" className="back-link">去首页浏览</Link>
        </div>
      ) : (
        <>
          <p className="result-info">共 {favoriteArticles.length} 篇收藏</p>
          <div className="article-grid">
            {favoriteArticles.map(article => (
              <BlogCard key={article.id} {...article} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default FavoritesPage
