import { Mail, Phone, MapPin, Clock, MessageCircle, Navigation } from 'lucide-react'
import useSeo from '../lib/useSeo'
import ContactForm from '../components/ContactForm'
import { PageHero, Button, Eyebrow } from '../components/ui'
import { site, isSet, fullAddress, addressLines, whatsappHref, mapEmbedSrc, mapDirectionsHref } from '../config/site'
import { seo } from '../config/seo'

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
  const c = site.contact
  const wa = whatsappHref()
  const address = fullAddress()
  const hours = c.hours.filter((h) => isSet(h.time))
  // Iframes of other sites are blocked inside the static preview, so it shows a placeholder there.
  const canEmbed = import.meta.env.MODE !== 'preview'

  return (
    <>
      <PageHero
        label="Contact us"
        title="Discuss Your Workforce Requirements"
        intro="Share your requirement and our team will get back to you with the right approach, timelines and a transparent proposal."
      />

      {/* Form + details */}
      <section className="py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">Send an enquiry</h2>
            <p className="mb-8 mt-2 text-[16px] text-steel-600">Tell us about the roles, headcount, location and start date. Our team will review your requirement and respond promptly.</p>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5" aria-label="Contact details">
            <div className="border border-steel-200 bg-steel-50 p-7 sm:p-9">
              <h2 className="font-display text-xl font-bold text-navy-900">Reach our team</h2>
              <ul className="mt-6 divide-y divide-steel-200">
                {isSet(c.phoneDial) && (
                  <Detail Icon={Phone} label="Business number">
                    <a href={`tel:${c.phoneDial}`} className="hover:text-accent">{c.phone}</a>
                  </Detail>
                )}
                <Detail Icon={Mail} label="Email">
                  <a href={`mailto:${c.email}`} className="break-all hover:text-accent">{c.email}</a>
                </Detail>
                {wa && (
                  <Detail Icon={MessageCircle} label="WhatsApp">
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-accent">Chat with us on WhatsApp</a>
                  </Detail>
                )}
                <Detail Icon={MapPin} label="Head office">
                  <address className="not-italic leading-relaxed">
                    {addressLines().map((l) => <span key={l} className="block">{l}</span>)}
                  </address>
                </Detail>
                {hours.length > 0 && (
                  <Detail Icon={Clock} label="Business hours">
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
              <Eyebrow className="mb-4">Our location</Eyebrow>
              <h2 id="map-h" className="font-display text-2xl font-bold text-navy-900 md:text-3xl">Visit our head office</h2>
              <p className="mt-2 text-[16px] text-steel-600">{address}</p>
            </div>
            <Button href={mapDirectionsHref()} target="_blank" rel="noopener noreferrer" variant="outline" className="shrink-0">
              <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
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
                <p className="text-[14px] text-steel-500">The live Google Map appears here on the published website.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
