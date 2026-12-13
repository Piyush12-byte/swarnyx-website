import { CheckCircle2 } from 'lucide-react'
import { clients, trustPoints } from '../data/content'
import { Eyebrow } from './ui'

/** "Trusted by" card that overlaps the hero. Edit clients and points in src/data/content.js. */
export default function TrustedBy() {
  const list = clients.filter((c) => c.enabled)
  if (!list.length) return null
  return (
    <section aria-labelledby="trusted-h" className="relative bg-steel-50 pb-16 md:pb-20">
      <div className="container relative z-10 -mt-10 lg:-mt-16">
        <div className="overflow-hidden rounded-lg bg-white shadow-[0_30px_70px_-30px_rgba(10,26,48,.35)] ring-1 ring-steel-200">
          <div className="h-1 bg-gradient-to-r from-accent via-[#5B9BFF] to-[#F28C28]" aria-hidden="true" />
          <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="min-w-0 lg:col-span-4">
              <Eyebrow className="mb-5">Our clients</Eyebrow>
              <h2 id="trusted-h" className="font-display text-3xl font-bold leading-tight tracking-tight text-navy-900 md:text-[2.5rem]">
                Trusted by leading names in Indian logistics
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-steel-600">
                Businesses that move goods across the country rely on Swarnyx to keep their warehouses, hubs and distribution networks staffed, every shift.
              </p>
            </div>

            <ul className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-8">
              {list.map((c) => (
                <li
                  key={c.name}
                  className="group flex flex-col rounded-lg border border-steel-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_40px_-24px_rgba(31,111,235,.45)]"
                >
                  <div className="flex h-36 items-center justify-center px-6 md:h-44 md:px-8">
                    <img
                      src={`${import.meta.env.BASE_URL}clients/${c.logo}`}
                      alt={c.name}
                      width={c.width}
                      height={c.height}
                      loading="lazy"
                      className={`${c.h} w-auto max-w-full object-contain`}
                    />
                  </div>
                  <div className="border-t border-steel-100 bg-steel-50/70 px-6 py-4">
                    <p className="text-[15px] font-semibold text-navy-900">{c.name}</p>
                    <p className="mt-0.5 text-[13.5px] text-steel-500">{c.sector}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid gap-4 border-t border-steel-200 bg-navy-900 px-8 py-6 text-white sm:grid-cols-3 md:px-12">
            {trustPoints.map((t) => (
              <li key={t} className="flex items-center gap-3 text-[15px] font-medium md:text-base">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-300" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
