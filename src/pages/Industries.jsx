import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import { PageHero, CtaBand } from '../components/ui'
import { industries } from '../data/content'

export default function Industries() {
  useSeo(seo.industries)
  const list = industries.filter((i) => i.enabled)

  return (
    <>
      <PageHero
        label="Industries"
        title="Workforce models shaped by each sector"
        intro="Every industry runs on different rhythms, risks and skill requirements. We plan deployments around how your sector actually operates."
        image="indWarehousing"
      />

      <section className="py-20 md:py-28">
        <div className="container grid gap-x-10 gap-y-16 md:grid-cols-2">
          {list.map((ind) => (
            <article key={ind.id} id={ind.id} className="scroll-mt-28">
              <div className="relative">
                <SmartImage name={ind.image} className="aspect-[16/9] w-full" />
                <span className="absolute bottom-0 left-0 flex h-14 w-14 items-center justify-center bg-navy-900 text-white">
                  <Icon name={ind.icon} className="h-6 w-6" />
                </span>
              </div>
              <h2 className="mt-7 font-display text-2xl font-bold text-navy-900">{ind.title}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-steel-600">{ind.text}</p>
              <div className="mt-6 border-t border-steel-200 pt-5">
                <h3 className="text-sm font-semibold text-navy-900">Typical roles we support</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {ind.roles.map((r) => (
                    <li key={r} className="bg-steel-100 px-3 py-1.5 text-[14px] text-steel-700">{r}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-steel-50 py-16">
        <div className="container grid gap-6 md:grid-cols-12 md:items-center">
          <h2 className="font-display text-2xl font-bold text-navy-900 md:col-span-5">Your industry is not listed?</h2>
          <p className="text-[17px] leading-relaxed text-steel-600 md:col-span-7">
            Our staffing and payroll processes apply to most operational environments. Share your requirement and we will tell you candidly whether we are the right fit.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
