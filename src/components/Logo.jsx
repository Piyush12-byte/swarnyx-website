import { Link } from 'react-router-dom'
import { site } from '../config/site'

/**
 * Official Swarnyx "S" mark. Files live in /public/brand:
 *   swarnyx-mark.webp      – header / footer mark (192px)
 *   swarnyx-logo-full.webp – full logo with wordmark (for print, social, about)
 *   favicon.png, apple-touch-icon.png – browser and phone icons
 */
export const brandAsset = (file) => `${import.meta.env.BASE_URL}brand/${file}`

export function LogoMark({ className = 'h-11 w-11', tile = false }) {
  const img = <img src={brandAsset('swarnyx-mark.webp')} alt="" width="192" height="192" className={tile ? 'h-[82%] w-[82%] object-contain' : `${className} object-contain`} />
  // On dark backgrounds the mark sits on a white tile so its colours stay true.
  return tile ? <span className={`inline-flex items-center justify-center rounded-md bg-white ${className}`}>{img}</span> : img
}

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <LogoMark tile={light} className="h-12 w-12" />
      <span className="leading-none">
        <span className={`block font-['Montserrat',sans-serif] text-[20px] font-bold tracking-[0.1em] ${light ? 'text-white' : 'text-[#16233A]'}`}>SWARNYX</span>
        <span className={`mt-1 block text-[10.5px] font-semibold tracking-[0.2em] ${light ? 'text-white/60' : 'text-steel-500'}`}>TECHNOLOGIES</span>
      </span>
    </Link>
  )
}
