import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../../../components/form/FormField.jsx'
import { TextInput, TextArea, SelectInput, FileUpload, SubmitButton } from '../../../components/form/Inputs.jsx'
import { useAuth } from '../../../context/AuthContext.jsx'
import { useLostFound } from '../../../context/LostFoundContext.jsx'
import { itemCategories, mallLocations } from '../../../data/formOptions.js'
import { isRequired, isNotFutureDate, isValidEmail, isValidPhone, minLength } from '../../../utils/validation.js'

const MAX_FILE_MB = 5
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

const initialForm = {
  itemName: '',
  category: '',
  colour: '',
  dateLost: '',
  location: '',
  description: '',
  contactName: '',
  email: '',
  phone: '',
}

function ReportLostItem() {
  const { user } = useAuth()
  const { submitReport } = useLostFound()

  const [form, setForm] = useState({
    ...initialForm,
    contactName: user?.name || '',
    email: user?.email || '',
  })
  const [photo, setPhoto] = useState(null)
  const [photoError, setPhotoError] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [submitError, setSubmitError] = useState('')

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handlePhotoChange(e) {
    const file = e.target.files?.[0]
    if (!file) { setPhoto(null); setPhotoError(''); return }
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setPhotoError('Please upload a JPG, PNG or WebP image.')
      setPhoto(null)
      return
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setPhotoError(`File is too large — max ${MAX_FILE_MB}MB.`)
      setPhoto(null)
      return
    }
    setPhotoError('')
    setPhoto(file)
  }

  function validate() {
    const next = {}
    if (!isRequired(form.itemName)) next.itemName = 'Item name is required.'
    if (!isRequired(form.category)) next.category = 'Select a category.'
    if (!isRequired(form.colour)) next.colour = 'Colour is required.'
    if (!isRequired(form.dateLost)) next.dateLost = 'Date lost is required.'
    else if (!isNotFutureDate(form.dateLost)) next.dateLost = 'Date cannot be in the future.'
    if (!isRequired(form.location)) next.location = 'Last-known location is required.'
    if (!isRequired(form.description) || !minLength(form.description, 10)) {
      next.description = 'Please enter a short description (at least 10 characters).'
    }
    if (!isRequired(form.contactName)) next.contactName = 'Your name is required.'
    if (!isRequired(form.email)) next.email = 'Email is required.'
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.'
    if (!isRequired(form.phone)) next.phone = 'Contact number is required.'
    else if (!isValidPhone(form.phone)) next.phone = 'Enter a valid phone number.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitError('')
    if (!validate()) return
    setLoading(true)
    submitReport({
      ...form,
      photoName: photo?.name || null,
    })
      .then((report) => setResult(report))
      .catch(() => setSubmitError('Something went wrong submitting your report. Please try again.'))
      .finally(() => setLoading(false))
  }

  if (result) {
    return (
      <div className="page-inner">
        <div className="panel" style={{ maxWidth: 560, margin: '40px auto', textAlign: 'center' }}>
          <div style={{ fontSize: 34, marginBottom: 12 }}>✅</div>
          <h2>Report submitted</h2>
          <p style={{ color: 'var(--text-dim)', margin: '10px 0 6px' }}>Your reference number is</p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 20, color: 'var(--gold)', fontWeight: 700 }}>{result.reference}</p>
          <p style={{ color: 'var(--text-dim)', fontSize: 13.5, marginBottom: 24 }}>
            Mall management will review your report and reach out using your contact details.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-brass" to="/customer">Back to Home</Link>
            <Link className="btn btn-ghost" to="/customer/lost-found">Back to Lost &amp; Found</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-inner">
      <div className="page-header">
        <h1>Report a Lost Item</h1>
        <p>Share essential item details so mall staff can help locate and return it.</p>
      </div>

      <form className="panel" style={{ maxWidth: 680 }} onSubmit={handleSubmit} noValidate>
        {submitError && <div className="form-banner error">{submitError}</div>}

        <p className="form-section-title">Item Details</p>
        <div className="form-row-2">
          <FormField label="Item Name" htmlFor="itemName" required error={errors.itemName}>
            <TextInput id="itemName" value={form.itemName} onChange={(e) => update('itemName', e.target.value)} error={errors.itemName} placeholder="e.g. iPhone 14, black wallet" />
          </FormField>
          <FormField label="Category" htmlFor="category" required error={errors.category}>
            <SelectInput id="category" options={itemCategories} value={form.category} onChange={(e) => update('category', e.target.value)} error={errors.category} />
          </FormField>
        </div>

        <div className="form-row-2">
          <FormField label="Colour" htmlFor="colour" required error={errors.colour}>
            <TextInput id="colour" value={form.colour} onChange={(e) => update('colour', e.target.value)} error={errors.colour} />
          </FormField>
          <FormField label="Date Lost" htmlFor="dateLost" required error={errors.dateLost}>
            <TextInput id="dateLost" type="date" value={form.dateLost} onChange={(e) => update('dateLost', e.target.value)} error={errors.dateLost} />
          </FormField>
        </div>

        <FormField label="Last-Known Location" htmlFor="location" required error={errors.location}>
          <SelectInput id="location" options={mallLocations} value={form.location} onChange={(e) => update('location', e.target.value)} error={errors.location} />
        </FormField>

        <FormField
          label="Description"
          htmlFor="description"
          required
          error={errors.description}
          hint="Case, accessories, or any identifying marks."
        >
          <TextArea id="description" rows={3} value={form.description} onChange={(e) => update('description', e.target.value)} error={errors.description} />
        </FormField>

        <FormField label="Photo (Optional)" htmlFor="photo" hint="JPG/PNG/WebP, up to 5MB." error={photoError}>
          <FileUpload id="photo" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoChange} fileName={photo?.name} error={photoError} />
        </FormField>

        <p className="form-section-title">Your Details</p>
        <FormField label="Your Name" htmlFor="contactName" required error={errors.contactName}>
          <TextInput id="contactName" value={form.contactName} onChange={(e) => update('contactName', e.target.value)} error={errors.contactName} />
        </FormField>
        <div className="form-row-2">
          <FormField label="Email" htmlFor="email" required error={errors.email}>
            <TextInput id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} error={errors.email} />
          </FormField>
          <FormField label="Contact Number" htmlFor="phone" required error={errors.phone}>
            <TextInput id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} error={errors.phone} />
          </FormField>
        </div>

        <SubmitButton loading={loading}>Submit Report</SubmitButton>
      </form>
    </div>
  )
}

export default ReportLostItem
