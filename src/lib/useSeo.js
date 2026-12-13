import { useEffect } from 'react'
import { site, isSet } from '../config/site'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Sets the page title, meta description and social tags for each route. */
export default function useSeo({ title, description, path = '' }) {
  useEffect(() => {
    const full = title ? `${title} | ${site.brand}` : `${site.brand} | ${site.tagline}`
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    if (isSet(site.domain)) {
      let link = document.head.querySelector('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = site.domain.replace(/\/$/, '') + path
      setMeta('property', 'og:image', site.domain.replace(/\/$/, '') + '/brand/swarnyx-logo-full.png')
    }
  }, [title, description, path])
}
