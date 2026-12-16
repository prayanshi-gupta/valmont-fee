// Plain JavaScript validation helpers (no regular expressions)
// so every rule is straightforward and easy to explain.

export function isRequired(value) {
  return value !== undefined && value !== null && String(value).trim() !== ''
}

export function isValidEmail(value) {
  if (!value) return false
  const email = String(value).trim()
  if (email.includes(' ')) return false

  const atIndex = email.indexOf('@')
  const lastAtIndex = email.lastIndexOf('@')
  if (atIndex <= 0 || atIndex !== lastAtIndex) return false

  const domainPart = email.slice(atIndex + 1)
  const dotIndex = domainPart.indexOf('.')
  return dotIndex > 0 && dotIndex < domainPart.length - 1
}

export function isValidPhone(value) {
  if (!value) return false
  const text = String(value).trim()
  if (text.length < 7 || text.length > 15) return false

  let digitCount = 0
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    const isDigit = ch >= '0' && ch <= '9'
    const isAllowedSymbol = ch === '+' || ch === '-' || ch === ' '
    if (!isDigit && !isAllowedSymbol) return false
    if (isDigit) digitCount += 1
  }
  return digitCount >= 7
}

export function minLength(value, n) {
  return String(value || '').trim().length >= n
}

export function isNotFutureDate(dateString) {
  if (!dateString) return true
  const today = new Date()
  today.setHours(23, 59, 59, 999)
  return new Date(dateString) <= today
}

export function isPositiveNumber(value) {
  const n = Number(value)
  return !Number.isNaN(n) && n > 0
}
