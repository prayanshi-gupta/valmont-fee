import mallInfo from '../../data/mall.js'

const floorGuide = [
  {
    floor: 'Ground Floor',
    details: 'Main Entrance, Concierge, Luxury Boutiques, Fine Jewelry, Watches & Timepieces, Parking Access.',
  },
  {
    floor: 'First Floor',
    details: 'Designer Fashion, Ready-to-Wear, Beauty & Fragrance, Footwear, Accessories, Elevators & Restrooms.',
  },
  {
    floor: 'Second Floor & Food Court',
    details: 'Fine Dining, Café & Bistro, Artisanal Coffee, Food Court, Specialty Foods, Boutique Cinema.',
  },
]

function MallMap() {
  return (
    <div className="page-inner">
      <div className="page-header">
        <span className="eyebrow">Directory &amp; Wayfinding</span>
        <h1>Explore VALMONT Galleria</h1>
        <p>View the complete floor plan showing stores, dining zones, restrooms, elevators, and entrances.</p>
      </div>

      <section className="static-map-frame" aria-label="Valmont Galleria floor plan">
        <img
          src={mallInfo.mapImage}
          alt={mallInfo.mapImageAlt}
          className="static-map-img"
        />
      </section>

      <section className="map-legend-grid" aria-label="Floor legend">
        {floorGuide.map((item) => (
          <article className="card feature-card" key={item.floor}>
            <span className="eyebrow">{item.floor}</span>
            <h3 style={{ marginTop: 6 }}>{item.floor}</h3>
            <p style={{ marginBottom: 0 }}>{item.details}</p>
          </article>
        ))}
      </section>
    </div>
  )
}

export default MallMap
