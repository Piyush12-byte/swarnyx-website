import { Wallet, ShieldCheck, MapPin, TrendingUp } from 'lucide-react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import CareerForm from '../components/CareerForm'
import { Button, SectionHeader, Eyebrow } from '../components/ui'
import { useContent, useL, useLang } from '../lib/i18n'
import { site } from '../config/site'

const perks = [
  { Icon: Wallet, title: 'Timely salary', text: 'Wages paid on schedule every month, with a clear payslip.', hi: { title: 'समय पर सैलरी', text: 'हर महीने तय समय पर वेतन, साफ़ सैलरी स्लिप के साथ।' } },
  { Icon: ShieldCheck, title: 'Statutory benefits', text: 'PF and ESIC coverage as applicable under law.', hi: { title: 'कानूनी लाभ', text: 'कानून के हिसाब से PF और ESIC का लाभ।' } },
  { Icon: MapPin, title: 'Work near you', text: 'Opportunities at client sites across different locations.', hi: { title: 'आपके पास काम', text: 'अलग-अलग जगहों पर क्लाइंट साइट्स पर काम के मौके।' } },
  { Icon: TrendingUp, title: 'Room to grow', text: 'Good performers are considered for lead and supervisory roles.', hi: { title: 'आगे बढ़ने का मौका', text: 'अच्छा काम करने वालों को लीड और सुपरवाइज़र के रोल के लिए चुना जाता है।' } },
]

export default function Careers() {
  useSeo(seo.careers)
  const L = useL()
  const { lang } = useLang()
  const { careerRoles } = useContent()

  return (
    <>
      {/* Split hero — distinct from other pages */}
      <section className="grid bg-white lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:py-24 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-16">
          <Eyebrow className="mb-5">{L('Careers', 'करियर')}</Eyebrow>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 md:text-5xl">{L(`Join ${site.name}`, `${site.name} से जुड़ें`)}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel-600">
            {L('We connect job seekers with steady work at reputable workplaces, and we look after the paperwork, payroll and benefits that come with it.', 'हम नौकरी ढूँढने वालों को अच्छी कंपनियों में पक्का काम दिलाते हैं, और उससे जुड़ी कागज़ी कार्रवाई, सैलरी और लाभ की पूरी ज़िम्मेदारी हम लेते हैं।')}
          </p>
          <div className="mt-8"><Button href="#apply" arrow onClick={(e) => { e.preventDefault(); document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' }) }}>{L('Apply Now', 'अभी अप्लाई करें')}</Button></div>
        </div>
        <SmartImage name="careers" eager className="h-72 w-full sm:h-96 lg:h-full lg:min-h-[480px]" />
      </section>

      {/* {L('Why work with us', 'हमारे साथ काम क्यों करें')} */}
      <section className="bg-navy-900 py-16 text-white md:py-20">
        <div className="container">
          <h2 className="font-display text-3xl font-bold">{L('Why work with us', 'हमारे साथ काम क्यों करें')}</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (lang === 'hi' ? { ...p, ...p.hi } : p)).map(({ Icon: I, title, text }) => (
              <li key={title}>
                <I className="h-6 w-6 text-sky-300" aria-hidden="true" strokeWidth={1.6} />
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-[15px] text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20 md:py-24">
        <div className="container">
          <SectionHeader label={L('Career opportunities', 'नौकरी के मौके')} title={L('Roles we regularly hire for', 'इन पदों पर हम अक्सर भर्ती करते हैं')} intro={L('Openings vary by location and client requirement. Apply with your preferred role and our recruitment team will contact you when a suitable position is available.', 'नौकरियाँ लोकेशन और क्लाइंट की ज़रूरत के हिसाब से बदलती रहती हैं। अपनी पसंद के रोल के लिए अप्लाई करें, सही पद खाली होते ही हमारी टीम आपसे संपर्क करेगी।')} />
          <ul className="mt-12 grid border-l border-t border-steel-200 sm:grid-cols-2 lg:grid-cols-3">
            {careerRoles.map((r) => (
              <li key={r.title} className="flex gap-4 border-b border-r border-steel-200 p-6">
                <Icon name={r.icon} className="h-6 w-6 shrink-0 text-accent" />
                <div>
                  <h3 className="font-display font-bold text-navy-900">{r.title}</h3>
                  <p className="mt-1 text-[15px] text-steel-600">{r.roles}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="scroll-mt-28 bg-steel-50 py-20 md:py-24">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader label={L('Apply now', 'अप्लाई करें')} title={L('Submit your application', 'अपना आवेदन भेजें')} />
            <p className="mt-5 text-[16px] leading-relaxed text-steel-600">
              {L('Fill in your details and attach your resume. If you do not have a resume, you can upload a document listing your work history and contact details.', 'अपनी जानकारी भरें और रिज़्यूमे लगाएँ। अगर रिज़्यूमे नहीं है, तो अपने पिछले काम और संपर्क की जानकारी वाला कोई भी डॉक्यूमेंट अपलोड कर सकते हैं।')}
            </p>
            <p className="mt-5 border-l-2 border-accent pl-4 text-[15px] text-navy-900">
              {L('Beware of anyone asking for money in exchange for a job offer in our name. Verify any offer by writing to', 'सावधान: अगर कोई हमारे नाम पर नौकरी के बदले पैसे माँगे, तो न दें। किसी भी ऑफ़र की पुष्टि के लिए लिखें:')} <a className="text-accent underline" href={`mailto:${site.contact.careersEmail || site.contact.email}`}>{site.contact.careersEmail || site.contact.email}</a>.
            </p>
          </div>
          <div className="border border-steel-200 bg-white p-6 sm:p-10 lg:col-span-8">
            <CareerForm />
          </div>
        </div>
      </section>
    </>
  )
}
