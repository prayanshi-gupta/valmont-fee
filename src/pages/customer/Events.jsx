import { useEffect, useState } from 'react'
import EventCard from '../../components/EventCard.jsx'
import Modal from '../../components/Modal.jsx'
import { TextInput } from '../../components/form/Inputs.jsx'
import FormField from '../../components/form/FormField.jsx'
import { useSaved } from '../../context/SavedContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { isRequired, isValidEmail } from '../../utils/validation.js'
import { loadFromStorage, saveToStorage } from '../../utils/storage.js'
import events from '../../data/events.js'

function Events() {
  const { savedEventIds, toggleEvent } = useSaved()
  const { user } = useAuth()
  const [registrations, setRegistrations] = useState(() => loadFromStorage('valmont_event_registrations', []))
  const [activeEvent, setActiveEvent] = useState(null)
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' })
  const [errors, setErrors] = useState({})
  const [banner, setBanner] = useState(null)

  useEffect(() => saveToStorage('valmont_event_registrations', registrations), [registrations])

  const isRegistered = (eventId) =>
    registrations.some((r) => r.eventId === eventId && r.email === (user?.email || form.email))

  function openEvent(event) {
    setActiveEvent(event)
    setBanner(null)
  }

  function handleRegister(e) {
    e.preventDefault()
    const next = {}
    if (!isRequired(form.name)) next.name = 'Name is required.'
    if (!isRequired(form.email)) next.email = 'Email is required.'
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    if (isRegistered(activeEvent.id)) {
      setBanner({ type: 'error', text: "You've already registered for this event." })
      return
    }
    setRegistrations((prev) => [...prev, { eventId: activeEvent.id, name: form.name, email: form.email }])
    setBanner({ type: 'success', text: 'Registration confirmed! See you there.' })
  }

  function cancelRegistration(eventId) {
    setRegistrations((prev) => prev.filter((r) => !(r.eventId === eventId && r.email === (user?.email || form.email))))
  }

  return (
    <div className="page-inner">
      <div className="page-header">
        <h1>Events</h1>
        <p>What's on at Valmont Galleria — register your spot or save an event for later.</p>
      </div>

      <div className="grid-3">
        {events.map((e) => (
          <EventCard key={e.id} event={e} onView={openEvent} saved={savedEventIds.has(e.id)} onToggleSave={toggleEvent} />
        ))}
      </div>

      {activeEvent && (
        <Modal onClose={() => setActiveEvent(null)}>
          <h3>{activeEvent.name}</h3>
          <p className="valid">{activeEvent.date} · {activeEvent.time} · {activeEvent.location}</p>
          <p>{activeEvent.description}</p>

          {banner && <div className={`form-banner ${banner.type}`}>{banner.text}</div>}

          {isRegistered(activeEvent.id) ? (
            <>
              <p style={{ color: 'var(--good)', fontWeight: 700, fontSize: 13.5 }}>✓ You're registered for this event.</p>
              <button className="btn btn-ghost btn-block" onClick={() => cancelRegistration(activeEvent.id)}>
                Cancel Registration
              </button>
            </>
          ) : (
            <form onSubmit={handleRegister}>
              <FormField label="Full Name" htmlFor="ev-name" required error={errors.name}>
                <TextInput id="ev-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
              </FormField>
              <FormField label="Email" htmlFor="ev-email" required error={errors.email}>
                <TextInput id="ev-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
              </FormField>
              <button type="submit" className="btn btn-brass btn-block">Register for Event</button>
            </form>
          )}
        </Modal>
      )}
    </div>
  )
}

export default Events
