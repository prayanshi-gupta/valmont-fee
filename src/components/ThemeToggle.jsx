import { useTheme } from '../context/ThemeContext.jsx'

function ThemeToggle({ className = 'icon-btn' }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      className={className}
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}

export default ThemeToggle
