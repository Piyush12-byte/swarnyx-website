import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import { whatsappHref } from '../config/site'

/** Scrolls to top on page change, or to the #section when a hash is present. */
// useLayoutEffect on the client so the new page is already at the top when the transition captures it
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const lastPath = useRef(pathname)
  useIsoLayoutEffect(() => {
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      // New page: land on the section straight away, so it fades in already in place.
      // Same page: glide to it.
      if (el) el.scrollIntoView({ behavior: samePage ? 'smooth' : 'auto', block: 'start' })
      return
    }
    if (!samePage) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

/** A thin blue line sweeps across the top whenever the page changes (not on first load). */
function RouteBar() {
  const { pathname } = useLocation()
  const first = useRef(true)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    setN((x) => x + 1)
  }, [pathname])
  return n > 0 ? <div key={n} className="route-bar" aria-hidden="true" /> : null
}

function WhatsAppButton() {
  const href = whatsappHref()
  const cls =
    'fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1FA855] font-semibold text-white shadow-lg hover:bg-[#178A45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FA855]'
  const inner = (
    <>
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="sr-only">WhatsApp</span>
    </>
  )
  // Shown only once a WhatsApp number is set in src/config/site.js
  if (!href) return null
  return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label="Enquire on WhatsApp">{inner}</a>
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <RouteBar />
    </div>
  )
}
