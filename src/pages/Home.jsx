import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import VideoShowcase from '../components/VideoShowcase'
import TrustedBy from '../components/TrustedBy'
import { Button, SectionHeader, CtaBand, Eyebrow } from '../components/ui'
import { useContent, useL } from '../lib/i18n'
import { site } from '../config/site'

export default function Home() {
  useSeo(seo.home)
  const L = useL()
  const { services, industries, strengths, approach, engagementIncludes } = useContent()
  const svc = services.filter((s) => s.enabled)
  const ind = industries.filter((i) => i.enabled)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <SmartImage name="hero" eager dark caption={false} className="absolute inset-0 -z-20 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" aria-hidden="true" />
        <div className="container flex min-h-[calc(100svh-112px)] max-h-[860px] flex-col justify-center py-20 md:min-h-[620px]">
          <Eyebrow light className="mb-6">{L(site.tagline, 'मैनपावर और वर्कफ़ोर्स सॉल्यूशंस')}</Eyebrow>
          <h1 className="max-w-3xl font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[4rem]">
            {L('Building Stronger Workforces. Powering Business Growth.', 'मज़बूत वर्कफ़ोर्स, बढ़ता बिज़नेस।')}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            {L('Swarnyx Technologies delivers dependable manpower and workforce solutions, helping businesses build efficient teams and maintain seamless operations.', 'Swarnyx Technologies भरोसेमंद मैनपावर और वर्कफ़ोर्स सॉल्यूशंस देता है, ताकि बिज़नेस अच्छी टीम बना सकें और उनका काम बिना रुकावट चलता रहे।')}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/services" arrow>{L('Explore Our Services', 'हमारी सर्विसेज़ देखें')}</Button>
            <Button to="/contact" variant="light">{L('Contact Our Team', 'हमसे संपर्क करें')}</Button>
          </div>
        </div>
      </section>

      <TrustedBy />

      {/* Optional verified facts strip */}
      {site.facts.show && site.facts.items.length > 0 && (
        <section className="border-b border-steel-200 bg-white">
          <div className="container grid grid-cols-2 divide-x divide-steel-200 md:grid-cols-4">
            {site.facts.items.map((f) => (
              <div key={f.label} className="px-6 py-8 first:pl-0">
                <p className="font-display text-3xl font-bold text-navy-900">{f.value}</p>
                <p className="mt-1 text-[15px] text-steel-600">{f.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* About */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader label={L('About Swarnyx', 'Swarnyx के बारे में')} title={L('People who keep your operations moving', 'वो लोग जो आपका काम चलाते रहते हैं')} />
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-steel-600">
              <p>
                {L('Swarnyx Technologies is a workforce solutions company serving businesses that depend on a steady, capable frontline. We supply, manage and pay the associates who power warehouses, distribution hubs, production floors and commercial sites.', 'Swarnyx Technologies एक वर्कफ़ोर्स सॉल्यूशंस कंपनी है, जो उन बिज़नेस के साथ काम करती है जिन्हें ग्राउंड पर भरोसेमंद और काबिल लोग चाहिए। वेयरहाउस, डिस्ट्रीब्यूशन हब, प्रोडक्शन फ़्लोर और कमर्शियल साइट्स पर काम करने वाले एसोसिएट्स को हम देते हैं, मैनेज करते हैं और उनका वेतन संभालते हैं।')}
              </p>
              <p>
                {L('Our work covers the complete associate lifecycle, from sourcing and onboarding to attendance, payroll and statutory compliance, so our clients can concentrate on running their business with confidence in the people behind it.', 'भर्ती और ऑनबोर्डिंग से लेकर अटेंडेंस, पेरोल और कानूनी कंप्लायंस तक, एसोसिएट का पूरा सफ़र हम संभालते हैं, ताकि हमारे क्लाइंट बेफ़िक्र होकर अपने बिज़नेस पर ध्यान दे सकें।')}
              </p>
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-dark">
              {L('More about our company', 'कंपनी के बारे में और जानें')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <figure className="overflow-hidden border border-steel-200">
            <SmartImage name="about" className="aspect-[4/3] w-full" />
            <figcaption className="flex items-center gap-4 bg-navy-900 px-6 py-5 text-white">
              <span className="h-10 w-1.5 shrink-0 rounded-full bg-sky-300" aria-hidden="true" />
              <span className="font-display text-lg font-semibold leading-snug">{L('Hire-to-exit workforce management under one accountable partner.', 'भर्ती से लेकर नौकरी छोड़ने तक, पूरा वर्कफ़ोर्स मैनेजमेंट एक ज़िम्मेदार पार्टनर के साथ।')}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Services */}
      <section className="bg-steel-50 py-20 md:py-28" aria-labelledby="services-h">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader label={L('Our services', 'हमारी सर्विसेज़')} title={L('Workforce solutions built around your operations', 'आपके काम के हिसाब से बने वर्कफ़ोर्स सॉल्यूशंस')} />
            <Button to="/services" variant="outline" arrow className="shrink-0">{L('All services', 'सभी सर्विसेज़')}</Button>
          </div>
          <div className="mt-12 grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-3">
            {svc.map((s) => (
              <Link key={s.id} to={`/services#${s.id}`} className="group flex flex-col bg-white">
                <div className="overflow-hidden">
                  <SmartImage name={s.image} className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <Icon name={s.icon} className="h-6 w-6 text-accent" />
                  <h3 className="mt-4 font-display text-xl font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-steel-600">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent">
                    {L('Learn more', 'और जानें')} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader label={L('Why choose Swarnyx', 'Swarnyx क्यों चुनें')} title={L('A partner you can rely on, shift after shift', 'हर शिफ्ट में भरोसेमंद पार्टनर')} intro={L('What our clients value is simple: the right people on site, paid correctly and managed well.', 'हमारे क्लाइंट्स को जो पसंद है, वो सीधा है: साइट पर सही लोग, सही वेतन और अच्छा मैनेजमेंट।')} />
            <Button to="/why-choose-us" variant="outline" arrow className="mt-8">{L('Our strengths', 'हमारी खूबियाँ')}</Button>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {strengths.map((s) => (
              <div key={s.title} className="border-t border-steel-200 pt-6">
                <Icon name={s.icon} className="h-6 w-6 text-accent" />
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoShowcase />

      {/* Industries */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader label={L('Industries we serve', 'हम किन इंडस्ट्रीज़ में काम करते हैं')} title={L('Workforce support for the sectors that keep India moving', 'उन सेक्टर्स के लिए वर्कफ़ोर्स, जो भारत को आगे बढ़ाते हैं')} intro={L('Our workforce models are shaped by the realities of each sector, from order cut-offs in fulfilment centres to safety norms on production floors.', 'हर सेक्टर की अपनी ज़रूरतें होती हैं, फ़ुलफ़िलमेंट सेंटर के ऑर्डर कट-ऑफ़ से लेकर प्रोडक्शन फ़्लोर के सेफ़्टी नियमों तक। हमारा काम करने का तरीका उन्हीं के हिसाब से बनता है।')} />
          <ul className="mt-12 grid border-l border-t border-steel-200 sm:grid-cols-2 lg:grid-cols-3">
            {ind.map((i) => (
              <li key={i.id} className="border-b border-r border-steel-200">
                <Link to={`/industries#${i.id}`} className="group flex h-full items-start gap-5 p-7 hover:bg-steel-50">
                  <Icon name={i.icon} className="h-7 w-7 shrink-0 text-navy-700 group-hover:text-accent" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">{i.title}</h3>
                    <p className="mt-1.5 text-[15px] text-steel-600">{i.roles.slice(0, 3).join(' · ')}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-navy-900 py-20 text-white md:py-28" aria-labelledby="approach-h">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow light className="mb-5">{L('How we work', 'हम कैसे काम करते हैं')}</Eyebrow>
              <h2 id="approach-h" className="font-display text-3xl font-bold leading-tight tracking-tight md:text-[2.5rem]">{L('A structured engagement, from first conversation to steady operations', 'पहली बातचीत से लेकर रोज़ के काम तक, एक साफ़ और तय प्रोसेस')}</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-relaxed text-white/70">
                {L('Every engagement follows the same disciplined four-stage process. You always know what happens next, who is responsible and what to expect from us.', 'हर काम एक ही तय चार-स्टेप प्रोसेस से होता है। आपको हमेशा पता रहता है कि आगे क्या होगा, ज़िम्मेदार कौन है और हमसे क्या उम्मीद करें।')}
              </p>
            </div>
          </div>

          <ol className="mt-16 grid gap-px overflow-hidden rounded border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <li key={a.title} className="flex flex-col bg-navy-900 p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-300/60 font-display font-bold text-sky-300">{i + 1}</span>
                  {i < approach.length - 1 && <ArrowRight className="hidden h-5 w-5 text-white/25 lg:block" aria-hidden="true" />}
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">{a.title}</h3>
                <p className="mt-1 text-sm font-semibold text-sky-300">{a.subtitle}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/70">{a.text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[14.5px] text-white/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">{L('Included in every engagement', 'हर काम में शामिल')}</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-white/70">
                {engagementIncludes.map((x) => (
                  <li key={x} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-300" aria-hidden="true" />{x}</li>
                ))}
              </ul>
            </div>
            <Button to="/contact" variant="light" arrow className="shrink-0">{L('Start with a requirement discussion', 'अपनी ज़रूरत पर बात शुरू करें')}</Button>
          </div>
        </div>
      </section>

      <CtaBand secondary={{ to: '/contact?type=quote', label: L('Get a Quote', 'कोटेशन लें') }} />
    </>
  )
}
