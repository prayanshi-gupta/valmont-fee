/**
 * FormField — label + error wrapper used around every input in the app.
 * Props: label, htmlFor, error, required, hint, children
 */
function FormField({ label, htmlFor, error, required, hint, children }) {
  return (
    <div className="form-field">
      <label htmlFor={htmlFor}>
        {label}{required && <span className="required-mark"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="field-hint">{hint}</p>}
      {error && (
        <p className="field-error" id={`${htmlFor}-error`} role="alert">
          ⚠ {error}
        </p>
      )}
    </div>
  )
}

export default FormField
