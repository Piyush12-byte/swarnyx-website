import { useState } from 'react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import Accordion from '../components/Accordion'
import { Button, Eyebrow } from '../components/ui'
import { faqs } from '../data/content'
import { site } from '../config/site'

export default function FAQ() {
  useSeo(seo.faq)
  const [cat, setCat] = useState(faqs[0].category)
  const current = faqs.find((f) => f.category === cat)

  return (
    <>
      <section className="border-b border-steel-200 bg-steel-50">
        <div className="container py-16 md:py-20">
          <Eyebrow className="mb-5">FAQ</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 md:text-5xl">Frequently asked questions</h1>
          <p className="mt-5 max-w-2xl text-lg text-steel-600">Clear answers on how we supply, manage and pay the workforce we deploy.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-3">
            <div role="tablist" aria-label="FAQ categories" className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-32 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-steel-200">
              {faqs.map((f) => {
                const active = f.category === cat
                return (
                  <button
                    key={f.category}
                    role="tab"
                    aria-selected={active}
                    aria-controls="faq-panel"
                    onClick={() => setCat(f.category)}
                    className={`shrink-0 whitespace-nowrap px-4 py-2.5 text-left text-[15px] lg:-ml-px lg:border-l-2 lg:py-3 ${
                      active ? 'bg-navy-900 font-semibold text-white lg:border-accent lg:bg-transparent lg:text-accent' : 'bg-steel-100 text-steel-600 hover:text-navy-900 lg:border-transparent lg:bg-transparent'
                    }`}
                  >
                    {f.category}
                  </button>
                )
              })}
            </div>
          </div>
          <div id="faq-panel" role="tabpanel" className="min-w-0 lg:col-span-9">
            <h2 className="mb-6 font-display text-2xl font-bold text-navy-900">{current.category}</h2>
            <Accordion key={cat} items={current.items} defaultOpen={0} />
            <div className="mt-14 flex flex-col items-start justify-between gap-5 bg-navy-900 p-8 text-white sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-xl font-bold">Still have a question?</p>
                <p className="mt-1 text-white/70">Write to us at {site.contact.email} or send an enquiry.</p>
              </div>
              <Button to="/contact" variant="light">Contact Our Team</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
