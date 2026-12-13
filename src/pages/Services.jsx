import { CheckCircle2 } from 'lucide-react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import { PageHero, Button, CtaBand } from '../components/ui'
import { useContent, useL } from '../lib/i18n'

export default function Services() {
  useSeo(seo.services)
  const L = useL()
  const { services } = useContent()
  const list = services.filter((s) => s.enabled)

  return (
    <>
      <PageHero
        label={L('Our services', 'हमारी सर्विसेज़')}
        title={L('Complete workforce solutions under one roof', 'एक ही जगह पूरे वर्कफ़ोर्स सॉल्यूशंस')}
        intro={L('Whether you need a handful of associates for a season or a fully managed team for a new site, our services can be used individually or combined into a single engagement.', 'चाहे आपको किसी सीज़न के लिए कुछ एसोसिएट्स चाहिए हों या नई साइट के लिए पूरी मैनेज की हुई टीम, हमारी सर्विसेज़ अलग-अलग या एक साथ ली जा सकती हैं।')}
      >
        <nav aria-label={L('Services on this page', 'इस पेज की सर्विसेज़')} className="mt-10 flex flex-wrap gap-2">
          {list.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }) }}
              className="border border-white/20 px-3.5 py-2 text-[14px] text-white/85 hover:border-white hover:text-white">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="divide-y divide-steel-200">
        {list.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 py-16 md:py-24" aria-labelledby={`${s.id}-h`}>
            <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <SmartImage name={s.image} className="aspect-[4/3] w-full" />
              </div>
              <div>
                <Icon name={s.icon} className="h-8 w-8 text-accent" />
                <h2 id={`${s.id}-h`} className="mt-5 font-display text-3xl font-bold leading-tight text-navy-900 md:text-[2.25rem]">{s.title}</h2>
                <p className="mt-5 text-[17px] leading-relaxed text-steel-600">{s.description}</p>
                <h3 className="mt-8 text-sm font-semibold text-navy-900">{L('Key benefits', 'मुख्य फ़ायदे')}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[15px] text-navy-900">
                      <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" /> {b}
                    </li>
                  ))}
                </ul>
                <Button to={`/contact?type=quote&service=${s.id}`} arrow className="mt-9">{L('Enquire about this service', 'इस सर्विस के बारे में पूछें')}</Button>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBand
        title={L('Need a combination of services?', 'एक से ज़्यादा सर्विस चाहिए?')}
        text={L('Most clients combine deployment with payroll and compliance management. Tell us what you need and we will propose a single, integrated engagement.', 'ज़्यादातर क्लाइंट डिप्लॉयमेंट के साथ पेरोल और कंप्लायंस भी लेते हैं। हमें अपनी ज़रूरत बताएँ, हम सब कुछ मिलाकर एक प्रपोज़ल देंगे।')}
        primary={{ to: '/contact?type=quote', label: L('Request a Proposal', 'प्रपोज़ल माँगें') }}
      />
    </>
  )
}
