import { ShieldCheck, SlidersHorizontal, Network, BadgeCheck, ThumbsUp, Handshake } from 'lucide-react'
import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import SmartImage from '../components/SmartImage'
import { PageHero, SectionHeader, CtaBand } from '../components/ui'
import { useL, useLang } from '../lib/i18n'

const reasons = [
  {
    Icon: ShieldCheck,
    title: 'Reliable manpower solutions',
    text: 'Associates are screened for role fit and documentation before deployment. When someone is absent or leaves, replacement is our responsibility, not yours.',
    points: ['Pre-deployment screening', 'Site and safety briefing', 'Replacement support'],
    hi: { title: 'भरोसेमंद मैनपावर', text: 'डिप्लॉयमेंट से पहले हर एसोसिएट का रोल के लिए सही होना और डॉक्यूमेंट जाँचे जाते हैं। कोई छुट्टी पर हो या नौकरी छोड़ दे, तो रिप्लेसमेंट की ज़िम्मेदारी हमारी है, आपकी नहीं।', points: ['डिप्लॉयमेंट से पहले जाँच', 'साइट और सेफ़्टी ब्रीफ़िंग', 'रिप्लेसमेंट सपोर्ट'] },
  },
  {
    Icon: SlidersHorizontal,
    title: 'Workforce flexibility',
    text: 'Demand is rarely constant. We scale teams up for peaks, new sites and seasonal events, and scale back when volumes settle, without long hiring cycles.',
    points: ['Short-notice ramp-ups', 'Seasonal and project teams', 'Shift-wise planning'],
    hi: { title: 'ज़रूरत के हिसाब से वर्कफ़ोर्स', text: 'काम हमेशा एक जैसा नहीं रहता। पीक, नई साइट और सीज़न में हम टीम बढ़ाते हैं, और काम कम होने पर घटाते हैं, बिना लंबी भर्ती के।', points: ['कम समय में ज़्यादा लोग', 'सीज़न और प्रोजेक्ट के लिए टीमें', 'शिफ्ट के हिसाब से प्लानिंग'] },
  },
  {
    Icon: Network,
    title: 'Professional coordination',
    text: 'Each client has a dedicated coordinator who manages attendance, escalations and reporting, giving you one point of contact for everything related to your workforce.',
    points: ['Single point of contact', 'Defined escalation path', 'Regular reporting'],
    hi: { title: 'प्रोफ़ेशनल कोऑर्डिनेशन', text: 'हर क्लाइंट के लिए एक तय कोऑर्डिनेटर होता है जो अटेंडेंस, शिकायतें और रिपोर्टिंग संभालता है, ताकि वर्कफ़ोर्स से जुड़ी हर बात के लिए आपके पास एक ही संपर्क हो।', points: ['एक ही संपर्क व्यक्ति', 'शिकायत का तय रास्ता', 'नियमित रिपोर्टिंग'] },
  },
  {
    Icon: BadgeCheck,
    title: 'Quality-focused operations',
    text: 'We measure ourselves on fill rates, attendance, retention and compliance, and review these with you so problems are addressed before they affect your operation.',
    points: ['Attendance monitoring', 'Periodic performance reviews', 'Process improvement'],
    hi: { title: 'क्वालिटी पर ध्यान', text: 'हम अपने काम को फ़िल रेट, अटेंडेंस, लोगों के टिकने और कंप्लायंस पर परखते हैं, और आपके साथ इनका रिव्यू करते हैं, ताकि कोई दिक्कत आपके काम पर असर डालने से पहले ही सुलझ जाए।', points: ['अटेंडेंस मॉनिटरिंग', 'समय-समय पर परफ़ॉर्मेंस रिव्यू', 'प्रोसेस में सुधार'] },
  },
  {
    Icon: ThumbsUp,
    title: 'Client satisfaction',
    text: 'Our service adapts to your shift patterns, site rules and reporting formats. We listen first and then design the deployment around your needs.',
    points: ['Requirement-led planning', 'Responsive support', 'Transparent costing'],
    hi: { title: 'क्लाइंट की संतुष्टि', text: 'हमारी सर्विस आपकी शिफ्ट, साइट के नियम और रिपोर्टिंग के तरीके के हिसाब से ढलती है। हम पहले आपकी बात सुनते हैं, फिर डिप्लॉयमेंट तैयार करते हैं।', points: ['ज़रूरत के हिसाब से प्लानिंग', 'जल्दी जवाब', 'पारदर्शी लागत'] },
  },
  {
    Icon: Handshake,
    title: 'Long-term relationships',
    text: 'We aim to become an extension of your operations team. Consistent service, fair treatment of associates and full compliance are what make partnerships last.',
    points: ['Consistent service standards', 'Fair and timely wages', 'Audit-ready compliance'],
    hi: { title: 'लंबे रिश्ते', text: 'हमारी कोशिश है कि हम आपकी ऑपरेशंस टीम का हिस्सा बन जाएँ। लगातार अच्छी सर्विस, एसोसिएट्स के साथ सही बर्ताव और पूरा कंप्लायंस ही रिश्तों को लंबा चलाते हैं।', points: ['हमेशा एक जैसी सर्विस', 'सही और समय पर वेतन', 'ऑडिट के लिए तैयार कंप्लायंस'] },
  },
]

export default function WhyChooseUs() {
  useSeo(seo.whyChooseUs)
  const L = useL()
  const { lang } = useLang()

  return (
    <>
      <PageHero
        label={L('Why choose us', 'हमें क्यों चुनें')}
        title={L('Reliability is not a promise. It is a process.', 'भरोसा सिर्फ़ वादा नहीं, एक तय प्रोसेस है।')}
        intro={L('Dependable staffing comes from disciplined screening, close supervision and responsible employment practices. Here is how we approach each of them.', 'भरोसेमंद स्टाफिंग सही जाँच, करीबी सुपरविज़न और ज़िम्मेदार रोज़गार से आती है। देखिए हम इनमें से हर चीज़ को कैसे करते हैं।')}
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-px bg-steel-200 md:grid-cols-2">
            {reasons.map((r) => (lang === 'hi' ? { ...r, ...r.hi } : r)).map(({ Icon, title, text, points }) => (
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
            <SectionHeader light label={L('Responsible employment', 'ज़िम्मेदार रोज़गार')} title={L('Treating associates well is good for your business', 'एसोसिएट्स के साथ अच्छा बर्ताव आपके बिज़नेस के लिए भी अच्छा है')} />
            <p className="mt-6 text-[17px] leading-relaxed text-white/75">
              {L('Associates who are paid correctly and on time, with their statutory benefits in place, stay longer and perform better. That is why we treat wage accuracy, PF and ESIC compliance and respectful treatment on site as part of the service we deliver to you.', 'जिन एसोसिएट्स को सही और समय पर वेतन और पूरे कानूनी लाभ मिलते हैं, वो लंबे समय तक टिकते हैं और बेहतर काम करते हैं। इसीलिए सही वेतन, PF और ESIC कंप्लायंस और साइट पर सम्मान को हम आपको दी जाने वाली सर्विस का हिस्सा मानते हैं।')}
            </p>
          </div>
          <SmartImage name="careers" dark className="aspect-[16/10] w-full" />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
