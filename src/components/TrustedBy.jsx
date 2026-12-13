import { CheckCircle2 } from 'lucide-react'
import { useContent, useL } from '../lib/i18n'
import { Eyebrow } from './ui'

function LogoTile({ c, hidden }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="mx-2.5 flex h-[104px] w-[220px] shrink-0 items-center justify-center rounded-lg border border-steel-200 bg-white px-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_14px_30px_-18px_rgba(31,111,235,.45)] md:mx-3"
    >
      <img
        src={`${import.meta.env.BASE_URL}clients/${c.logo}`}
        alt={hidden ? '' : c.name}
        title={c.name}
        width={c.w}
        height={c.h}
        decoding="async"
        draggable="false"
        style={{ width: c.w, height: c.h }}
        className="max-w-full select-none object-contain"
      />
    </li>
  )
}

/**
 * Scrolling strip of brand logos (moves left, loops forever, pauses on hover).
 * Edit the list in src/data/content.js → clients.
 */
export default function TrustedBy() {
  const L = useL()
  const { clients, trustPoints } = useContent()
  const list = clients.filter((c) => c.enabled)
  if (!list.length) return null
  const seconds = Math.max(30, list.length * 4) // same calm speed however many logos

  return (
    <section aria-labelledby="trusted-h" className="relative bg-steel-50 pb-16 md:pb-20">
      <div className="container relative z-10 -mt-10 lg:-mt-16">
        <div className="overflow-hidden rounded-lg bg-white shadow-[0_30px_70px_-30px_rgba(10,26,48,.35)] ring-1 ring-steel-200">
          <div className="h-1 bg-gradient-to-r from-accent via-[#5B9BFF] to-[#F28C28]" aria-hidden="true" />

          <div className="grid gap-6 px-8 pb-8 pt-10 md:px-12 md:pt-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow className="mb-5">{L('Our footprint', 'हमारी पहुँच')}</Eyebrow>
              <h2 id="trusted-h" className="font-display text-3xl font-bold leading-tight tracking-tight text-navy-900 md:text-[2.5rem]">
                {L('Our workforce has powered operations for leading brands', 'हमारे वर्कफ़ोर्स ने बड़े ब्रांड्स के काम को आगे बढ़ाया है')}
              </h2>
            </div>
            <p className="text-[17px] leading-relaxed text-steel-600 lg:col-span-5">
              {L('From e-commerce fulfilment and retail to manufacturing and logistics, Swarnyx associates have supported warehouses, hubs and sites for these organisations, directly and through our logistics partners.', 'ई-कॉमर्स और रिटेल से लेकर मैन्युफ़ैक्चरिंग और लॉजिस्टिक्स तक, Swarnyx के एसोसिएट्स ने इन कंपनियों के वेयरहाउस, हब और साइट्स पर काम किया है, सीधे और हमारे लॉजिस्टिक्स पार्टनर्स के ज़रिए।')}
            </p>
          </div>

          {/* Logo strip */}
          <div className="marquee border-y border-steel-100 bg-steel-50/60 py-7" role="region" aria-label={L('Brands supported by our workforce', 'ब्रांड्स जिनके साथ हमारे वर्कफ़ोर्स ने काम किया')}>
            <ul className="marquee-track flex w-max" style={{ '--marquee-duration': `${seconds}s` }}>
              {list.map((c) => <LogoTile key={c.logo} c={c} />)}
              {list.map((c) => <LogoTile key={c.logo + '-2'} c={c} hidden />)}
            </ul>
          </div>

          <div className="flex flex-col gap-4 bg-navy-900 px-8 py-6 text-white md:flex-row md:items-center md:justify-between md:px-12">
            <ul className="grid gap-4 sm:grid-cols-3 md:flex md:gap-10">
              {trustPoints.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px] font-medium md:text-base">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-300" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-center text-[12.5px] text-steel-500">
          {L('Logos are trademarks of their respective owners and indicate organisations where our associates have been deployed.', 'सभी लोगो उनकी अपनी कंपनियों के ट्रेडमार्क हैं और उन संस्थाओं को दिखाते हैं जहाँ हमारे एसोसिएट्स डिप्लॉय हुए हैं।')}
        </p>
      </div>
    </section>
  )
}
