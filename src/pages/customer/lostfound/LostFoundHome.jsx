import { Link } from 'react-router-dom'

const steps = [
  { n: '1', title: 'Report', text: 'Describe the item — a photo helps but is never required.' },
  { n: '2', title: 'Review', text: 'Mall management checks your report against items found on site.' },
  { n: '3', title: 'Verify', text: 'Staff may follow up using the contact details you provide.' },
  { n: '4', title: 'Recovery', text: 'If approved, mall management arranges collection or delivery and contacts you directly.' },
]

function LostFoundHome() {
  return (
    <div className="page-inner">
      <section className="lf-hero">
        <span className="eyebrow" style={{ color: 'var(--gold)' }}>Mall Service</span>
        <h1>Lost something at Valmont Galleria?</h1>
        <p>
          Report a lost item from your phone — no need to find the control room in person.
          Mall management reviews every report and will reach out using the contact details you provide.
        </p>
        <div className="actions">
          <Link className="btn btn-brass" to="/customer/lost-found/report">Report a Lost Item</Link>
        </div>
      </section>

      <div className="section-head">
        <span className="eyebrow">How it works</span>
        <h2>A reviewed process, start to finish</h2>
      </div>
      <div className="lf-steps">
        {steps.map((s) => (
          <div className="lf-step" key={s.n}>
            <div className="n">STEP {s.n}</div>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>

      <div className="lf-trust-note">
        <strong>A note on trust &amp; privacy:</strong> Submitting a report does not guarantee your item
        will be found, and a description or photo does not automatically prove ownership. Mall
        management reviews every report internally and will contact you directly with updates —
        this is a student demo, so there is no customer-facing status tracker, and no real
        documents are uploaded to a server.
      </div>

      <div className="card feature-card" style={{ marginTop: 20, maxWidth: 420 }}>
        <div className="icon">📝</div>
        <h3>Report a Lost Item</h3>
        <p>Tell us what you lost, where, and when. A photo is optional — a good description works too.</p>
        <Link className="btn btn-brass btn-sm" to="/customer/lost-found/report">Start a Report →</Link>
      </div>
    </div>
  )
}

export default LostFoundHome
