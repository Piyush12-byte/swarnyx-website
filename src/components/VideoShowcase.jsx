import { useRef, useState } from 'react'
import { Eyebrow } from './ui'
import { useL } from '../lib/i18n'
import { Play, X } from 'lucide-react'
import { site, isSet } from '../config/site'
import { LogoMark } from './Logo'

/**
 * Corporate video section. Configure in src/config/site.js → video.
 * With no video set, it shows a designed placeholder; pressing play explains
 * that the video is coming soon rather than failing silently.
 */
export default function VideoShowcase() {
  const L = useL()
  const { type, duration } = site.video
  // Paths that start with / are files in /public; prefix the site's base so they also work in sub-folders.
  const local = (u) => (isSet(u) && u.startsWith('/') ? import.meta.env.BASE_URL + u.slice(1) : u)
  const src = type === 'file' ? local(site.video.src) : site.video.src
  const poster = local(site.video.poster)
  const hasVideo = isSet(src)
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState(false)
  const videoRef = useRef(null)

  const start = () => {
    if (!hasVideo) return setNotice(true)
    setPlaying(true)
    if (type === 'file') setTimeout(() => videoRef.current?.play().catch(() => {}), 0)
  }

  return (
    <section className="bg-navy-950 py-20 text-white md:py-24" aria-labelledby="video-title">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow light className="mb-5">{L('Company film', 'कंपनी फ़िल्म')}</Eyebrow>
            <h2 id="video-title" className="font-display text-3xl font-bold leading-tight md:text-[2.5rem]">{L('See how Swarnyx works on the ground', 'देखिए Swarnyx ज़मीन पर कैसे काम करता है')}</h2>
          </div>
          <p className="text-[17px] leading-relaxed text-white/70 lg:col-span-5">
            {L('A short introduction to how we plan, deploy and manage workforces for our clients, from first requirement to steady operations.', 'एक छोटा परिचय कि हम अपने क्लाइंट्स के लिए वर्कफ़ोर्स को कैसे प्लान, डिप्लॉय और मैनेज करते हैं, पहली ज़रूरत से लेकर रोज़ के काम तक।')}
          </p>
        </div>

        <div className="relative mt-12 aspect-video w-full overflow-hidden bg-navy-900 ring-1 ring-white/10">
          {playing && type === 'youtube' && (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0`}
              title={`${site.brand} company video`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
          {type === 'file' && hasVideo && (
            <video
              ref={videoRef}
              className={`absolute inset-0 h-full w-full object-cover ${playing ? '' : 'invisible'}`}
              src={src}
              poster={poster || undefined}
              controls={playing}
              preload="metadata"
              playsInline
            />
          )}

          {!playing && (
            <button type="button" onClick={start} className="group absolute inset-0 flex h-full w-full items-center justify-center text-left" aria-label={L('Play company video', 'कंपनी वीडियो चलाएँ')}>
              {isSet(poster) ? (
                <><img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute inset-0 bg-navy-950/25 transition-colors group-hover:bg-navy-950/10" aria-hidden="true" /></>
              ) : (
                <div className="video-pattern absolute inset-0" aria-hidden="true">
                  <LogoMark tile className="absolute left-8 top-8 h-14 w-14" />
                </div>
              )}
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-navy-900 shadow-2xl transition-transform group-hover:scale-105 md:h-24 md:w-24">
                <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
              </span>
              <span className="absolute bottom-0 left-0 right-0 flex items-end justify-between bg-gradient-to-t from-navy-950/80 to-transparent px-8 pb-5 pt-12 text-sm text-white/90">
                <span>{site.brand} · {L('Company introduction', 'कंपनी परिचय')}</span>
                {duration && <span>{duration}</span>}
              </span>
            </button>
          )}

          {notice && (
            <div role="status" className="absolute inset-0 flex items-center justify-center bg-navy-950/90 p-6 text-center">
              <div className="max-w-md">
                <p className="font-display text-xl font-semibold">{L('Our company film is coming soon', 'हमारी कंपनी फ़िल्म जल्द आ रही है')}</p>
                <p className="mt-2 text-white/70">{L('In the meantime, our team is happy to walk you through our services directly.', 'तब तक हमारी टीम आपको सीधे अपनी सर्विसेज़ के बारे में बताने के लिए तैयार है।')}</p>
                <button type="button" onClick={() => setNotice(false)} className="mt-6 inline-flex items-center gap-2 border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-navy-900">
                  <X className="h-4 w-4" aria-hidden="true" /> {L('Close', 'बंद करें')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
