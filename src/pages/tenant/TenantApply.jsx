import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../../components/form/FormField.jsx'
import { TextInput, TextArea, SelectInput, CheckboxField, SubmitButton } from '../../components/form/Inputs.jsx'
import { useTenantApplications } from '../../context/TenantContext.jsx'
import { businessCategories, spaceTypes } from '../../data/formOptions.js'
import mallInfo from '../../data/mall.js'
import { isRequired, isValidEmail, isValidPhone, isPositiveNumber } from '../../utils/validation.js'

const initialForm = {
  applicantName: '',
  businessEmail: '',
  contactNumber: '',
  businessName: '',
  businessCategory: '',
  description: '',
  spaceType: '',
  areaSqft: '',
  openingDate: '',
}

function TenantApply() {
  const { submitApplication } = useTenantApplications()
  const [form, setForm] = useState(initialForm)
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [submitError, setSubmitError] = useState('')

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const next = {}
    if (!isRequired(form.applicantName)) next.applicantName = 'Your name is required.'
    if (!isRequired(form.businessEmail)) next.businessEmail = 'Business email is required.'
    else if (!isValidEmail(form.businessEmail)) next.businessEmail = 'Enter a valid email.'
    if (!isRequired(form.contactNumber)) next.contactNumber = 'Contact number is required.'
    else if (!isValidPhone(form.contactNumber)) next.contactNumber = 'Enter a valid phone number.'
    if (!isRequired(form.businessName)) next.businessName = 'Business name is required.'
    if (!isRequired(form.businessCategory)) next.businessCategory = 'Select a category.'
    if (!isRequired(form.description)) next.description = 'Describe your products or services.'
    if (!isRequired(form.spaceType)) next.spaceType = 'Select a space type.'
    if (!isRequired(form.areaSqft)) next.areaSqft = 'Required area is required.'
    else if (!isPositiveNumber(form.areaSqft)) next.areaSqft = 'Enter a positive number.'
    if (!isRequired(form.openingDate)) next.openingDate = 'Intended opening date is required.'
    if (!agreed) next.agreed = 'You must acknowledge the terms to submit.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitError('')
    if (!validate()) return
    setLoading(true)
    submitApplication(form)
      .then((app) => setResult(app))
      .catch(() => setSubmitError('Submission failed. Please try again.'))
      .finally(() => setLoading(false))
  }

  if (result) {
    return (
      <div className="auth-wrap">
        <div className="auth-card" style={{ textAlign: 'center', maxWidth: 480 }}>
          <div style={{ fontSize: 34, marginBottom: 12 }}>✅</div>
          <h2>Application submitted</h2>
          <p style={{ color: 'var(--text-dim)', fontSize: 13.5, margin: '10px 0' }}>Your reference number is</p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 20, color: 'var(--gold)', fontWeight: 700, marginBottom: 20 }}>{result.reference}</p>
          <p style={{ color: 'var(--text-dim)', fontSize: 13, marginBottom: 20 }}>
            Mall management will review your request and follow up using your contact details.
          </p>
          <Link className="btn btn-brass btn-block" to="/">Back to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-inner" style={{ maxWidth: 720 }}>
      <div className="page-header">
        <h1>Apply for Space at {mallInfo.name}</h1>
        <p>Submit your business details for mall management review.</p>
      </div>

      <form className="panel" onSubmit={handleSubmit} noValidate>
        {submitError && <div className="form-banner error">{submitError}</div>}

        <p className="form-section-title" style={{ marginTop: 0 }}>Applicant Information</p>
        <FormField label="Full Name" htmlFor="applicantName" required error={errors.applicantName}>
          <TextInput id="applicantName" value={form.applicantName} onChange={(e) => update('applicantName', e.target.value)} error={errors.applicantName} />
        </FormField>
        <div className="form-row-2">
          <FormField label="Business Email" htmlFor="businessEmail" required error={errors.businessEmail}>
            <TextInput id="businessEmail" type="email" value={form.businessEmail} onChange={(e) => update('businessEmail', e.target.value)} error={errors.businessEmail} />
          </FormField>
          <FormField label="Contact Number" htmlFor="contactNumber" required error={errors.contactNumber}>
            <TextInput id="contactNumber" value={form.contactNumber} onChange={(e) => update('contactNumber', e.target.value)} error={errors.contactNumber} />
          </FormField>
        </div>

        <p className="form-section-title">Business Information</p>
        <div className="form-row-2">
          <FormField label="Business / Brand Name" htmlFor="businessName" required error={errors.businessName}>
            <TextInput id="businessName" value={form.businessName} onChange={(e) => update('businessName', e.target.value)} error={errors.businessName} />
          </FormField>
          <FormField label="Business Category" htmlFor="businessCategory" required error={errors.businessCategory}>
            <SelectInput id="businessCategory" options={businessCategories} value={form.businessCategory} onChange={(e) => update('businessCategory', e.target.value)} error={errors.businessCategory} />
          </FormField>
        </div>
        <FormField label="Describe Your Products / Services" htmlFor="description" required error={errors.description}>
          <TextArea id="description" rows={3} value={form.description} onChange={(e) => update('description', e.target.value)} error={errors.description} />
        </FormField>

        <p className="form-section-title">Space Requirements</p>
        <div className="form-row-2">
          <FormField label="Requested Space Type" htmlFor="spaceType" required error={errors.spaceType}>
            <SelectInput id="spaceType" options={spaceTypes} value={form.spaceType} onChange={(e) => update('spaceType', e.target.value)} error={errors.spaceType} />
          </FormField>
          <FormField label="Required Area (sq ft)" htmlFor="areaSqft" required error={errors.areaSqft}>
            <TextInput id="areaSqft" type="number" min="1" value={form.areaSqft} onChange={(e) => update('areaSqft', e.target.value)} error={errors.areaSqft} />
          </FormField>
        </div>
        <FormField label="Intended Opening Date" htmlFor="openingDate" required error={errors.openingDate}>
          <TextInput id="openingDate" type="date" value={form.openingDate} onChange={(e) => update('openingDate', e.target.value)} error={errors.openingDate} />
        </FormField>

        <CheckboxField
          id="agree"
          label="I confirm the information above is accurate and ready for mall management review."
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          error={errors.agreed}
        />

        <SubmitButton loading={loading}>Submit Application</SubmitButton>
      </form>
    </div>
  )
}

export default TenantApply
