import { ShieldCheck, SlidersHorizontal, Network, BadgeCheck, ThumbsUp, Handshake } from 'lucide-react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import { PageHero, SectionHeader, CtaBand } from '../components/ui'

const reasons = [
  {
    Icon: ShieldCheck,
    title: 'Reliable manpower solutions',
    text: 'Associates are screened for role fit and documentation before deployment. When someone is absent or leaves, replacement is our responsibility, not yours.',
    points: ['Pre-deployment screening', 'Site and safety briefing', 'Replacement support'],
  },
  {
    Icon: SlidersHorizontal,
    title: 'Workforce flexibility',
    text: 'Demand is rarely constant. We scale teams up for peaks, new sites and seasonal events, and scale back when volumes settle, without long hiring cycles.',
    points: ['Short-notice ramp-ups', 'Seasonal and project teams', 'Shift-wise planning'],
  },
  {
    Icon: Network,
    title: 'Professional coordination',
    text: 'Each client has a dedicated coordinator who manages attendance, escalations and reporting, giving you one point of contact for everything related to your workforce.',
    points: ['Single point of contact', 'Defined escalation path', 'Regular reporting'],
  },
  {
    Icon: BadgeCheck,
    title: 'Quality-focused operations',
    text: 'We measure ourselves on fill rates, attendance, retention and compliance, and review these with you so problems are addressed before they affect your operation.',
    points: ['Attendance monitoring', 'Periodic performance reviews', 'Process improvement'],
  },
  {
    Icon: ThumbsUp,
    title: 'Client satisfaction',
    text: 'Our service adapts to your shift patterns, site rules and reporting formats. We listen first and then design the deployment around your needs.',
    points: ['Requirement-led planning', 'Responsive support', 'Transparent costing'],
  },
  {
    Icon: Handshake,
    title: 'Long-term relationships',
    text: 'We aim to become an extension of your operations team. Consistent service, fair treatment of associates and full compliance are what make partnerships last.',
    points: ['Consistent service standards', 'Fair and timely wages', 'Audit-ready compliance'],
  },
]

export default function WhyChooseUs() {
  useSeo(seo.whyChooseUs)

  return (
    <>
      <PageHero
        label="Why choose us"
        title="Reliability is not a promise. It is a process."
        intro="Dependable staffing comes from disciplined screening, close supervision and responsible employment practices. Here is how we approach each of them."
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-px bg-steel-200 md:grid-cols-2">
            {reasons.map(({ Icon, title, text, points }) => (
              <article key={title} className="flex gap-6 bg-white p-8 md:p-10">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent-light text-accent">
                  <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.6} />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-navy-900">{title}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-steel-600">{text}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium text-navy-700">
                    {points.map((p) => <li key={p} className="before:mr-2 before:inline-block before:h-1.5 before:w-1.5 before:bg-accent before:align-middle">{p}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="container grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader light label="Responsible employment" title="Treating associates well is good for your business" />
            <p className="mt-6 text-[17px] leading-relaxed text-white/75">
              Associates who are paid correctly and on time, with their statutory benefits in place, stay longer and perform better. That is why we treat wage accuracy, PF and ESIC compliance and respectful treatment on site as part of the service we deliver to you.
            </p>
          </div>
          <SmartImage name="careers" dark className="aspect-[16/10] w-full" />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
