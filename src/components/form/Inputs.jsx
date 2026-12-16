// A handful of small, reusable controlled inputs. Each one is a thin
// wrapper around a real semantic HTML element so FormField can label
// and error-annotate it consistently.

export function TextInput({ id, error, ...props }) {
  return (
    <input
      id={id}
      className={`tf-input ${error ? 'has-error' : ''}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    />
  )
}

export function TextArea({ id, error, rows = 4, ...props }) {
  return (
    <textarea
      id={id}
      rows={rows}
      className={`tf-input ${error ? 'has-error' : ''}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    />
  )
}

export function SelectInput({ id, error, options, placeholder = 'Select...', ...props }) {
  return (
    <select
      id={id}
      className={`tf-input ${error ? 'has-error' : ''}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    >
      <option value="">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  )
}

export function CheckboxField({ id, label, checked, onChange, error }) {
  return (
    <div className="checkbox-field">
      <label htmlFor={id} className="checkbox-label">
        <input id={id} type="checkbox" checked={checked} onChange={onChange} />
        <span>{label}</span>
      </label>
      {error && <p className="field-error" role="alert">⚠ {error}</p>}
    </div>
  )
}

export function FileUpload({ id, onChange, accept, error, fileName }) {
  return (
    <div className="file-upload">
      <input id={id} type="file" accept={accept} onChange={onChange} className="file-input" />
      <label htmlFor={id} className="file-upload-label">
        📎 {fileName || 'Choose file (optional)'}
      </label>
      {error && <p className="field-error" role="alert">⚠ {error}</p>}
    </div>
  )
}

export function SubmitButton({ loading, children, ...props }) {
  return (
    <button type="submit" className="btn btn-brass btn-block" disabled={loading} {...props}>
      {loading ? 'Please wait…' : children}
    </button>
  )
}
