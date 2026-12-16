import { useEffect, useRef } from 'react'

function SearchBar({ value, onChange, placeholder = 'Search...', autoFocus = false }) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus()
  }, [autoFocus])

  return (
    <div className="search-bar">
      <span className="icon">🔍</span>
      <input ref={inputRef} type="text" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

export default SearchBar
