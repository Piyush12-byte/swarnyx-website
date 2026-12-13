import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as en from '../data/content'
import * as hi from '../data/content.hi'

/**
 * LANGUAGE — English is the default. Visitors can switch to Hindi with the
 * EN | हिं toggle; the choice is remembered in their browser.
 *
 * In components:
 *   const L = useL();        L('English text', 'हिंदी टेक्स्ट')
 *   const c = useContent();  c.services, c.faqs … in the current language
 * Hindi versions of the structured content live in src/data/content.hi.js.
 */
const KEY = 'swarnyx-lang'
const LangCtx = createContext({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('en')

  // Restore the visitor's choice after the first paint (pages are pre-rendered in English).
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === 'hi') setLangState('hi')
    } catch { /* storage unavailable */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en'
  }, [lang])

  const setLang = useCallback((l) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* storage unavailable */ }
  }, [])

  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)

/** Returns L(en, hi): the text for the current language (falls back to English). */
export function useL() {
  const { lang } = useLang()
  return useCallback((enText, hiText) => (lang === 'hi' && hiText != null ? hiText : enText), [lang])
}

// Merge Hindi fields over English items, matched by id (or position).
function mergeList(enList, hiList) {
  if (!hiList) return enList
  return enList.map((item, i) => {
    const h = (item && item.id && hiList.find((x) => x.id === item.id)) || hiList[i]
    if (!h) return item
    if (typeof item !== 'object') return h
    return { ...item, ...h }
  })
}

/** Structured site content (services, industries, FAQs…) in the current language. */
export function useContent() {
  const { lang } = useLang()
  return useMemo(() => {
    if (lang !== 'hi') return en
    return {
      ...en,
      services: mergeList(en.services, hi.services),
      industries: mergeList(en.industries, hi.industries),
      strengths: mergeList(en.strengths, hi.strengths),
      approach: mergeList(en.approach, hi.approach),
      engagementIncludes: hi.engagementIncludes,
      values: mergeList(en.values, hi.values),
      commitments: hi.commitments,
      careerRoles: mergeList(en.careerRoles, hi.careerRoles),
      faqs: hi.faqs,
      trustPoints: hi.trustPoints,
      // Form choices: Hindi labels, English values (so emails stay consistent)
      jobRoleLabels: hi.jobRoleLabels,
      experienceLabels: hi.experienceLabels,
    }
  }, [lang])
}

/** EN | हिं switch. */
export function LangToggle({ className = '', dark = false }) {
  const { lang, setLang } = useLang()
  const base = 'h-8 min-w-[40px] px-2.5 text-[13px] font-semibold rounded transition-colors'
  const on = dark ? 'bg-white text-navy-900' : 'bg-navy-900 text-white'
  const off = dark ? 'text-white/75 hover:text-white' : 'text-steel-600 hover:text-navy-900'
  return (
    <div role="group" aria-label="Language / भाषा" className={`inline-flex items-center gap-0.5 rounded-md p-0.5 ${dark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-steel-100 ring-1 ring-steel-200'} ${className}`}>
      <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')} className={`${base} ${lang === 'en' ? on : off}`}>
        EN
      </button>
      <button type="button" lang="hi" aria-pressed={lang === 'hi'} onClick={() => setLang('hi')} className={`${base} ${lang === 'hi' ? on : off}`} title="हिंदी में देखें">
        हिं
      </button>
    </div>
  )
}
