function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="chip-row">
      {categories.map((cat) => (
        <button key={cat} className={`chip ${selected === cat ? 'active' : ''}`} onClick={() => onSelect(cat)}>
          {cat}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
