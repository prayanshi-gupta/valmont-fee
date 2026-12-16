import { useState } from 'react'

/**
 * ImageWithFallback — if an external image URL fails (or none is given),
 * show a simple styled initials panel instead of a broken image icon.
 * Keeps the app's core functionality independent of image loading.
 */
function ImageWithFallback({ src, alt, fallbackText }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className="img-fallback" role="img" aria-label={alt}>
        {fallbackText || '🖼'}
      </div>
    )
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}

export default ImageWithFallback
