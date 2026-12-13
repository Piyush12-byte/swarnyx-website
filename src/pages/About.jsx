import { Check } from 'lucide-react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import { PageHero, SectionHeader, CtaBand, Button, Eyebrow } from '../components/ui'
import { values, commitments, approach } from '../data/content'
import { site } from '../config/site'
import { brandAsset } from '../components/Logo'

export default function About() {
  useSeo(seo.about)

  return (
    <>
      <PageHero
        label="About us"
        title="A workforce partner built on accountability"
        intro={`${site.brand} helps businesses staff, manage and pay the people who keep their operations running, with the discipline and transparency a long-term partnership demands.`}
        image="aboutTeam"
      />

      {/* Who we are */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader label="Who we are" title="Focused on the frontline workforce" />
            <img src={brandAsset('swarnyx-logo-full.webp')} alt={`${site.legalName} logo`} width="1200" height="957" loading="lazy" className="mt-10 w-56 md:w-64" />
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-steel-600 lg:col-span-7">
            <p>
              {site.brand} is a manpower and workforce solutions company and a brand of {site.legalName}. We work with logistics operators, warehouses, manufacturers and commercial establishments that need dependable people in operational roles.
            </p>
            <p>
              Our team understands that a missed shift on a loading dock or a production line has a direct cost. We therefore treat staffing as an operational service, with planning, supervision and reporting, rather than a one-time placement.
            </p>
            <p>
              Alongside deployment, we take full responsibility for payroll and statutory obligations of the associates we engage, including PF, ESIC and the records that sustain compliance from the day an associate joins until the day they exit.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-navy-900 text-white">
        <div className="container grid md:grid-cols-2">
          <div className="border-white/10 py-16 md:border-r md:py-20 md:pr-14">
            <Eyebrow light>Our mission</Eyebrow>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug md:text-[1.75rem]">
              To provide businesses with reliable, well-managed and fully compliant manpower, so that every site has the right people at the right time.
            </p>
          </div>
          <div className="border-t border-white/10 py-16 md:border-t-0 md:py-20 md:pl-14">
            <Eyebrow light>Our vision</Eyebrow>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug md:text-[1.75rem]">
              To be the most trusted workforce and payroll solutions partner, empowering businesses across industries with reliable, skilled and future-ready manpower that drives operational excellence and growth.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader label="Core values" title="The principles behind every deployment" align="center" />
          <dl className="mx-auto mt-14 grid max-w-5xl gap-px bg-steel-200 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-8">
                <dt className="font-display text-lg font-bold text-navy-900">{v.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-steel-600">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Commitment + Approach */}
      <section className="bg-steel-50 py-20 md:py-28">
        <div className="container grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader label="Our commitment to clients" title="What you can expect from us" />
            <ul className="mt-8 space-y-4">
              {commitments.map((c) => (
                <li key={c} className="flex gap-3 text-[16px] text-navy-900">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader label="Our approach to workforce solutions" title="Planned, supervised and reviewed" />
            <ol className="mt-8 space-y-6">
              {approach.map((a, i) => (
                <li key={a.title} className="flex gap-5">
                  <span className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display font-bold text-navy-900">{a.title}</p>
                    <p className="mt-1 text-[15px] text-steel-600">{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Why Swarnyx */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SmartImage name="whyUs" className="aspect-[4/3] w-full" />
          <div>
            <SectionHeader label="Why Swarnyx Logistics" title="One partner from hiring to exit" />
            <p className="mt-6 text-[17px] leading-relaxed text-steel-600">
              Many businesses work with one agency for sourcing, another for payroll and handle compliance themselves. We bring these responsibilities together under one accountable partner, which means fewer handovers, clearer reporting and less risk.
            </p>
            <Button to="/why-choose-us" variant="outline" arrow className="mt-8">Why clients choose us</Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
