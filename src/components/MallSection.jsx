import { useRef, useState } from 'react'

function MallSection({ mall, storeCount }) {
  const descRef = useRef(null)
  const [expanded, setExpanded] = useState(false)

  function toggleDescription() {
    if (descRef.current) descRef.current.classList.toggle('expanded')
    setExpanded((prev) => !prev)
  }

  return (
    <section className="galleria-hero" aria-labelledby="galleria-heading">
      <figure className="galleria-media">
        <img src={mall.heroImage} alt={mall.heroImageAlt} loading="lazy" />
        <figcaption className="galleria-caption">{mall.name}</figcaption>
      </figure>
      <article className="galleria-info">
        <span className="eyebrow">{mall.poweredBy}</span>
        <h2 id="galleria-heading">{mall.name}</h2>
        <p className="galleria-type">{mall.type} · {storeCount} flagship stores · {mall.floors.length} floors</p>
        <p ref={descRef} className="galleria-desc">{mall.description}</p>
        <button className="galleria-toggle" onClick={toggleDescription} aria-expanded={expanded}>
          {expanded ? 'Show less ▲' : 'Read more ▼'}
        </button>
        <div className="galleria-floors">
          {mall.floors.map((floor) => <span key={floor} className="chip">{floor}</span>)}
        </div>
      </article>
    </section>
  )
}

export default MallSection
