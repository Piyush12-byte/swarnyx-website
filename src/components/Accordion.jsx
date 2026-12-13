import { useId, useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function Accordion({ items, defaultOpen = -1 }) {
  const [open, setOpen] = useState(defaultOpen)
  const base = useId()
  return (
    <div className="divide-y divide-steel-200 border-y border-steel-200">
      {items.map((it, i) => {
        const isOpen = open === i
        const btn = `${base}-b${i}`
        const panel = `${base}-p${i}`
        return (
          <div key={it.q}>
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left font-display text-[17px] font-semibold text-navy-900 hover:text-accent"
              >
                {it.q}
                <span className="mt-0.5 shrink-0 text-accent">{isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}</span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} hidden={!isOpen} className="pb-6 pr-10 text-[16px] leading-relaxed text-steel-600">
              {it.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
