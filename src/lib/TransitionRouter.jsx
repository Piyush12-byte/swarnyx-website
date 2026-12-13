import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Router } from 'react-router-dom'
import { createBrowserHistory, createMemoryHistory } from '@remix-run/router'

// When the site lives in a sub-folder (e.g. GitHub Pages /swarnyx-website/), routes sit under it.
export const basename = import.meta.env.MODE === 'preview' ? '/' : import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const pathOf = (loc) => (loc.pathname.replace(/\/$/, '') || '/')

/**
 * Router that animates EVERY page change the same way: link clicks, buttons,
 * browser back/forward and links to a section on another page.
 * - Chrome, Edge, Safari: the View Transitions API ("fade through", styled in index.css).
 * - Other browsers: the same fade-and-lift on the page content.
 * Visitors who ask their device to reduce motion get instant page changes.
 */
const animateMain = () =>
  document.getElementById('main')?.animate(
    [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, offset: 0.45 }, { opacity: 1, transform: 'none' }],
    { duration: 460, easing: 'cubic-bezier(.16,1,.3,1)' },
  )

/**
 * memory = true keeps the address bar untouched (used for the claude.ai preview, whose
 * frame reacts to address changes). The real website uses normal URLs.
 */
export default function TransitionRouter({ memory = false, children }) {
  const historyRef = useRef(null)
  if (!historyRef.current) historyRef.current = memory ? createMemoryHistory({ v5Compat: true }) : createBrowserHistory({ v5Compat: true })
  const history = historyRef.current
  const [state, setState] = useState({ action: history.action, location: history.location })
  const current = useRef(state.location)

  useLayoutEffect(
    () =>
      history.listen(({ action, location }) => {
        const pageChanged = pathOf(location) !== pathOf(current.current)
        current.current = location
        const apply = () => flushSync(() => setState({ action, location }))
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!pageChanged || reduce) return apply()
        if (document.startViewTransition) {
          try {
            const t = document.startViewTransition(apply)
            // If the browser skips the transition for any reason, still animate the page in.
            t.ready.catch(animateMain)
          } catch {
            apply()
            animateMain()
          }
        } else {
          apply()
          animateMain()
        }
      }),
    [history],
  )

  return (
    <Router basename={basename} location={state.location} navigationType={state.action} navigator={history}>
      {children}
    </Router>
  )
}
