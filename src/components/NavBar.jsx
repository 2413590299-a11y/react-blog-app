// 文件路径：src/components/NavBar.jsx
// 文件路径：src/components/NavBar.jsx
import { useFavorites } from '../context/FavoriteContext'
import { useDarkMode } from '../hooks/useDarkMode'

function NavBar() {
  const { favoriteCount } = useFavorites()
  const { isDark, toggleDark } = useDarkMode()

  return (
    <header className="navbar">
      <a href="/" className="logo">RUNOOB Blog</a>
      <nav>
        <a href="/">首页</a>
        <button className="theme-toggle" onClick={toggleDark}>
          {isDark ? '☀️' : '🌙'}
        </button>
        <a href="/favorites" className="fav-link">
          收藏{favoriteCount > 0 && <span className="fav-badge">{favoriteCount}</span>}
        </a>
      </nav>
    </header>
  )
}
export default NavBar