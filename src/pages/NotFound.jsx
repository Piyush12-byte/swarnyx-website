import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import { Button, Eyebrow } from '../components/ui'
import { useL } from '../lib/i18n'

export default function NotFound() {
  useSeo(seo.notFound)
  const L = useL()
  return (
    <section className="container flex min-h-[60vh] flex-col items-start justify-center py-24">
      <Eyebrow>{L('Error 404', 'एरर 404')}</Eyebrow>
      <h1 className="mt-3 font-display text-4xl font-bold text-navy-900">{L('This page could not be found', 'ये पेज नहीं मिला')}</h1>
      <p className="mt-4 max-w-lg text-lg text-steel-600">{L('The link may be outdated, or the page may have moved.', 'हो सकता है लिंक पुराना हो, या पेज कहीं और चला गया हो।')}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/" arrow>{L('Go to homepage', 'होमपेज पर जाएँ')}</Button>
        <Button to="/contact" variant="outline">{L('Contact us', 'संपर्क करें')}</Button>
      </div>
    </section>
  )
}
