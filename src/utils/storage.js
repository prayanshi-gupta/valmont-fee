// Tiny localStorage helper shared by every Context provider.
// Keeps the "read JSON, fall back safely" pattern in one place instead
// of repeating try/catch everywhere.

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    // Malformed JSON (or storage unavailable) — don't crash the app.
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Demo app — if storage fails (e.g. private browsing quota) we just
    // keep working in memory for the rest of the session.
  }
}

// Simple demo ID generator — not cryptographically unique, fine for a
// frontend prototype. Format e.g. "LF-7F3K2".
export function generateReference(prefix) {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `${prefix}-${rand}`
}
