import { Mail, Phone, MapPin, Clock, MessageCircle, Navigation } from 'lucide-react'
import useSeo from '../lib/useSeo'
import ContactForm from '../components/ContactForm'
import { PageHero, Button, Eyebrow } from '../components/ui'
import { site, isSet, fullAddress, addressLines, whatsappHref, mapEmbedSrc, mapDirectionsHref } from '../config/site'
import { seo } from '../config/seo'
import { useL } from '../lib/i18n'

function Detail({ Icon, label, children }) {
  return (
    <li className="flex gap-4 py-5 first:pt-0 last:pb-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-white text-accent ring-1 ring-steel-200">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-steel-500">{label}</p>
        <div className="mt-1 text-[16px] text-navy-900">{children}</div>
      </div>
    </li>
  )
}

export default function Contact() {
  useSeo(seo.contact)
  const L = useL()
  const c = site.contact
  const wa = whatsappHref()
  const address = fullAddress()
  const hours = c.hours.filter((h) => isSet(h.time))
  // Iframes of other sites are blocked inside the static preview, so it shows a placeholder there.
  const canEmbed = import.meta.env.MODE !== 'preview'

  return (
    <>
      <PageHero
        label={L('Contact us', 'संपर्क करें')}
        title={L('Discuss Your Workforce Requirements', 'अपनी वर्कफ़ोर्स की ज़रूरत बताएँ')}
        intro={L('Share your requirement and our team will get back to you with the right approach, timelines and a transparent proposal.', 'अपनी ज़रूरत बताएँ, हमारी टीम सही तरीके, समय और पारदर्शी प्रपोज़ल के साथ आपसे संपर्क करेगी।')}
      />

      {/* Form + details */}
      <section className="py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">{L('Send an enquiry', 'हमें संदेश भेजें')}</h2>
            <p className="mb-8 mt-2 text-[16px] text-steel-600">{L('Tell us about the roles, headcount, location and start date. Our team will review your requirement and respond promptly.', 'रोल, लोगों की संख्या, लोकेशन और शुरू होने की तारीख़ बताएँ। हमारी टीम आपकी ज़रूरत देखकर जल्दी जवाब देगी।')}</p>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5" aria-label={L('Contact details', 'संपर्क की जानकारी')}>
            <div className="border border-steel-200 bg-steel-50 p-7 sm:p-9">
              <h2 className="font-display text-xl font-bold text-navy-900">{L('Reach our team', 'हमारी टीम से जुड़ें')}</h2>
              <ul className="mt-6 divide-y divide-steel-200">
                {isSet(c.phoneDial) && (
                  <Detail Icon={Phone} label={L('Business number', 'बिज़नेस नंबर')}>
                    <a href={`tel:${c.phoneDial}`} className="hover:text-accent">{c.phone}</a>
                  </Detail>
                )}
                <Detail Icon={Mail} label={L('Email', 'ईमेल')}>
                  <a href={`mailto:${c.email}`} className="break-all hover:text-accent">{c.email}</a>
                </Detail>
                {wa && (
                  <Detail Icon={MessageCircle} label="WhatsApp">
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{L('Chat with us on WhatsApp', 'WhatsApp पर बात करें')}</a>
                  </Detail>
                )}
                <Detail Icon={MapPin} label={L('Location', 'लोकेशन')}>
                  <address className="not-italic leading-relaxed">
                    {addressLines().map((l) => <span key={l} className="block">{l}</span>)}
                  </address>
                </Detail>
                {hours.length > 0 && (
                  <Detail Icon={Clock} label={L('Business hours', 'काम का समय')}>
                    <dl className="space-y-1">
                      {hours.map((h) => (
                        <div key={h.days} className="flex flex-wrap gap-x-3">
                          <dt className="text-steel-600">{h.days}</dt>
                          <dd>{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </Detail>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-steel-200 bg-steel-50 py-16 md:py-20" aria-labelledby="map-h">
        <div className="container">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow className="mb-4">{L('Our location', 'हमारी लोकेशन')}</Eyebrow>
              <h2 id="map-h" className="font-display text-2xl font-bold text-navy-900 md:text-3xl">{L('Where we are based', 'हम कहाँ हैं')}</h2>
              <p className="mt-2 text-[16px] text-steel-600">{address}</p>
            </div>
            <Button href={mapDirectionsHref()} target="_blank" rel="noopener noreferrer" variant="outline" className="shrink-0">
              <Navigation className="h-4 w-4" aria-hidden="true" /> {L('Open in Google Maps', 'Google Maps पर देखें')}
            </Button>
          </div>
          <div className="overflow-hidden border border-steel-200 bg-white">
            {canEmbed ? (
              <iframe
                title={`${site.brand} office location on Google Maps`}
                src={mapEmbedSrc()}
                className="block h-[360px] w-full border-0 md:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="map-placeholder flex h-[360px] flex-col items-center justify-center gap-3 text-center md:h-[440px]">
                <MapPin className="h-9 w-9 text-accent" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-navy-900">{address}</p>
                <p className="text-[14px] text-steel-500">{L('The live Google Map appears here on the published website.', 'लाइव वेबसाइट पर यहाँ Google Map दिखेगा।')}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
