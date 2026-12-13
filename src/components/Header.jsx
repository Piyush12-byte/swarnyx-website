import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, Phone, Mail } from 'lucide-react'
import Logo from './Logo'
import { Button } from './ui'
import { services } from '../data/content'
import { site, isSet } from '../config/site'

const activeServices = services.filter((s) => s.enabled)

export const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  {
    to: '/services',
    label: 'Our Services',
    children: [
      ...activeServices.map((s) => ({ to: `/services#${s.id}`, label: s.title })),
      { to: '/services', label: 'View all services', strong: true },
    ],
  },
  { to: '/industries', label: 'Industries' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/careers', label: 'Careers' },
  {
    to: '/contact',
    label: 'Contact Us',
    children: [
      { to: '/contact', label: 'Contact our team' },
      { to: '/faq', label: 'Frequently asked questions' },
    ],
  },
]

function Dropdown({ item }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onDoc = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [])
  const active = pathname.startsWith(item.to) || item.children.some((c) => pathname === c.to.split('#')[0])

  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <div className="flex items-center">
        <NavLink to={item.to} className={`nav-link ${active ? 'is-active' : ''}`}>{item.label}</NavLink>
        <button
          type="button"
          aria-label={`${item.label} menu`}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="-ml-1 p-1 text-steel-500 hover:text-navy-900"
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-3">
          <ul className="w-72 border border-steel-200 bg-white py-2 shadow-[0_12px_32px_-12px_rgba(10,26,48,.25)]">
            {item.children.map((c) => (
              <li key={c.to + c.label}>
                <Link
                  to={c.to}
                  className={`block px-5 py-2.5 text-[15px] hover:bg-steel-50 hover:text-accent ${
                    c.strong ? 'mt-1 border-t border-steel-100 pt-3 font-semibold text-accent' : 'text-navy-900'
                  }`}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`sticky top-0 z-40 bg-white transition-shadow ${scrolled ? 'shadow-[0_1px_0_#DCE1E8,0_8px_24px_-16px_rgba(10,26,48,.3)]' : 'border-b border-steel-200'}`}>
      {/* Utility bar */}
      <div className="hidden bg-navy-950 text-[13px] text-white/70 md:block">
        <div className="container flex h-9 items-center justify-between">
          <span>{site.tagline} · {site.contact.address.city}, {site.contact.address.country}</span>
          <div className="flex items-center gap-6">
            {isSet(site.contact.phoneDial) && (
              <a href={`tel:${site.contact.phoneDial}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {site.contact.phone}
              </a>
            )}
            <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" /> {site.contact.email}
            </a>
          </div>
        </div>
      </div>

      <div className="container flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {nav.map((item) =>
              item.children ? (
                <Dropdown key={item.to} item={item} />
              ) : (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Button to="/contact?type=quote" className="hidden h-11 sm:inline-flex">Get a Quote</Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-steel-200 text-navy-900 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto border-t border-steel-200 bg-white md:top-[112px] xl:hidden">
          <nav aria-label="Mobile" className="container py-4">
            <ul className="divide-y divide-steel-100">
              {nav.map((item) => (
                <li key={item.to} className="py-1">
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `block py-3 font-display text-lg font-semibold ${isActive ? 'text-accent' : 'text-navy-900'}`}
                  >
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <ul className="mb-2 ml-1 border-l border-steel-200 pl-4">
                      {item.children.filter((c) => !c.strong && c.to !== item.to).map((c) => (
                        <li key={c.to}>
                          <Link to={c.to} className="block py-2 text-[15px] text-steel-600 hover:text-accent">{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Button to="/contact?type=quote" className="mt-6 w-full">Get a Quote</Button>
            <div className="mt-6 space-y-2 text-[15px] text-steel-600">
              {isSet(site.contact.phoneDial) && <a className="block" href={`tel:${site.contact.phoneDial}`}>{site.contact.phone}</a>}
              <a className="block" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
