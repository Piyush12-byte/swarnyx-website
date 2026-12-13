import useSeo from '../lib/useSeo'
import { seo } from '../config/seo'
import { Button, Eyebrow } from '../components/ui'

export default function NotFound() {
  useSeo(seo.notFound)
  return (
    <section className="container flex min-h-[60vh] flex-col items-start justify-center py-24">
      <Eyebrow>Error 404</Eyebrow>
      <h1 className="mt-3 font-display text-4xl font-bold text-navy-900">This page could not be found</h1>
      <p className="mt-4 max-w-lg text-lg text-steel-600">The link may be outdated, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/" arrow>Go to homepage</Button>
        <Button to="/contact" variant="outline">Contact us</Button>
      </div>
    </section>
  )
}
