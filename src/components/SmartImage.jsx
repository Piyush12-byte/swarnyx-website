import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { images } from '../config/images'

/**
 * Image with lazy loading and a designed fallback panel, so a missing or
 * blocked photo never shows a broken-image icon.
 * Use `name` to pull from src/config/images.js, or pass src/alt directly.
 */
export default function SmartImage({ name, src, alt, className = '', eager = false, dark = false, caption = true }) {
  const cfg = name ? images[name] : null
  const url = src ?? cfg?.src
  const text = alt ?? cfg?.alt ?? ''
  const [failed, setFailed] = useState(!url)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={text}
        className={`img-fallback flex items-end ${dark ? 'bg-navy-950' : 'bg-navy-800'} ${className}`}
      >
        {caption && <span className="m-4 inline-flex items-center gap-2 text-xs text-white/60">
          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" /> {text}
        </span>}
      </div>
    )
  }
  return (
    <img
      src={url}
      alt={text}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
