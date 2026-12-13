import { Check } from 'lucide-react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import { PageHero, SectionHeader, CtaBand, Button, Eyebrow } from '../components/ui'
import { useContent, useL } from '../lib/i18n'
import { site } from '../config/site'
import { brandAsset } from '../components/Logo'

export default function About() {
  useSeo(seo.about)
  const L = useL()
  const { values, commitments, approach } = useContent()

  return (
    <>
      <PageHero
        label={L('About us', 'हमारे बारे में')}
        title={L('A workforce partner built on accountability', 'ज़िम्मेदारी पर टिका वर्कफ़ोर्स पार्टनर')}
        intro={L(`${site.brand} helps businesses staff, manage and pay the people who keep their operations running, with the discipline and transparency a long-term partnership demands.`, `${site.brand} बिज़नेस के लिए उन लोगों को भर्ती, मैनेज और वेतन देने का काम करता है जो उनका काम चलाते हैं, उसी अनुशासन और पारदर्शिता के साथ जो लंबे रिश्ते के लिए ज़रूरी है।`)}
        image="aboutTeam"
      />

      {/* Who we are */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader label={L('Who we are', 'हम कौन हैं')} title={L('Focused on the frontline workforce', 'ग्राउंड पर काम करने वाले वर्कफ़ोर्स पर फ़ोकस')} />
            <img src={brandAsset('swarnyx-logo-full.webp')} alt={`${site.legalName} logo`} width="1200" height="957" loading="lazy" className="mt-10 w-56 md:w-64" />
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-steel-600 lg:col-span-7">
            <p>
              {L(`${site.brand} is a manpower and workforce solutions company and a brand of ${site.legalName}. We work with logistics operators, warehouses, manufacturers and commercial establishments that need dependable people in operational roles.`, `${site.brand} एक मैनपावर और वर्कफ़ोर्स सॉल्यूशंस कंपनी है और ${site.legalName} का एक ब्रांड है। हम लॉजिस्टिक्स कंपनियों, वेयरहाउस, मैन्युफ़ैक्चरर्स और कमर्शियल संस्थानों के साथ काम करते हैं, जिन्हें ऑपरेशनल कामों के लिए भरोसेमंद लोग चाहिए।`)}
            </p>
            <p>
              {L('Our team understands that a missed shift on a loading dock or a production line has a direct cost. We therefore treat staffing as an operational service, with planning, supervision and reporting, rather than a one-time placement.', 'हमारी टीम समझती है कि लोडिंग डॉक या प्रोडक्शन लाइन पर एक शिफ्ट छूटने का सीधा नुकसान होता है। इसलिए हम स्टाफिंग को एक बार की प्लेसमेंट नहीं, बल्कि प्लानिंग, सुपरविज़न और रिपोर्टिंग वाली लगातार चलने वाली सर्विस मानते हैं।')}
            </p>
            <p>
              {L('Alongside deployment, we take full responsibility for payroll and statutory obligations of the associates we engage, including PF, ESIC and the records that sustain compliance from the day an associate joins until the day they exit.', 'डिप्लॉयमेंट के साथ-साथ, हमारे एसोसिएट्स के पेरोल और कानूनी ज़िम्मेदारियों की पूरी ज़िम्मेदारी हमारी होती है, जिसमें PF, ESIC और जॉइनिंग से लेकर नौकरी छोड़ने तक के सभी रिकॉर्ड शामिल हैं।')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-navy-900 text-white">
        <div className="container grid md:grid-cols-2">
          <div className="border-white/10 py-16 md:border-r md:py-20 md:pr-14">
            <Eyebrow light>{L('Our mission', 'हमारा मिशन')}</Eyebrow>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug md:text-[1.75rem]">
              {L('To provide businesses with reliable, well-managed and fully compliant manpower, so that every site has the right people at the right time.', 'बिज़नेस को भरोसेमंद, अच्छे से मैनेज और पूरी तरह कंप्लायंट मैनपावर देना, ताकि हर साइट पर सही समय पर सही लोग हों।')}
            </p>
          </div>
          <div className="border-t border-white/10 py-16 md:border-t-0 md:py-20 md:pl-14">
            <Eyebrow light>{L('Our vision', 'हमारा विज़न')}</Eyebrow>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug md:text-[1.75rem]">
              {L('To be the most trusted workforce and payroll solutions partner, empowering businesses across industries with reliable, skilled and future-ready manpower that drives operational excellence and growth.', 'सबसे भरोसेमंद वर्कफ़ोर्स और पेरोल सॉल्यूशंस पार्टनर बनना, और हर इंडस्ट्री के बिज़नेस को भरोसेमंद, स्किल्ड और भविष्य के लिए तैयार मैनपावर देना, जो बेहतरीन काम और ग्रोथ को आगे बढ़ाए।')}
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeader label={L('Core values', 'हमारे मूल्य')} title={L('The principles behind every deployment', 'हर डिप्लॉयमेंट के पीछे के उसूल')} align="center" />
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
            <SectionHeader label={L('Our commitment to clients', 'क्लाइंट्स से हमारा वादा')} title={L('What you can expect from us', 'आप हमसे क्या उम्मीद कर सकते हैं')} />
            <ul className="mt-8 space-y-4">
              {commitments.map((c) => (
                <li key={c} className="flex gap-3 text-[16px] text-navy-900">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader label={L('Our approach to workforce solutions', 'वर्कफ़ोर्स सॉल्यूशंस का हमारा तरीका')} title={L('Planned, supervised and reviewed', 'प्लान, सुपरविज़न और रिव्यू के साथ')} />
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
            <SectionHeader label={L(`Why ${site.name}`, `${site.name} क्यों`)} title={L('One partner from hiring to exit', 'भर्ती से नौकरी छोड़ने तक, एक ही पार्टनर')} />
            <p className="mt-6 text-[17px] leading-relaxed text-steel-600">
              {L('Many businesses work with one agency for sourcing, another for payroll and handle compliance themselves. We bring these responsibilities together under one accountable partner, which means fewer handovers, clearer reporting and less risk.', 'कई बिज़नेस भर्ती के लिए एक एजेंसी, पेरोल के लिए दूसरी रखते हैं और कंप्लायंस ख़ुद संभालते हैं। हम ये सारी ज़िम्मेदारियाँ एक ही भरोसेमंद पार्टनर के तहत लाते हैं, यानी कम झंझट, साफ़ रिपोर्टिंग और कम जोखिम।')}
            </p>
            <Button to="/why-choose-us" variant="outline" arrow className="mt-8">{L('Why clients choose us', 'क्लाइंट्स हमें क्यों चुनते हैं')}</Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
