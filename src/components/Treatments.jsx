import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { treatmentImages } from '../data'
import { useT } from '../i18n'
import { goToForm } from './Contact'
import { MaskText, Reveal, ease } from './motion'

// Hoja verde como la del logo
export function Leaf({ className = 'size-3.5' }) {
  return (
    <svg viewBox="0 0 16 16" className={`shrink-0 text-leaf ${className}`} aria-hidden="true">
      <path d="M14 2C7 2 2.500 5.500 2.500 10.500c0 1.300.4 2.400 1 3.300C5 9.500 8 7 11 5.800 8.300 7.600 6 10.200 4.800 14c1 .5 2 .7 3.100.7C12.200 14.700 14 9.800 14 2Z" fill="currentColor" />
    </svg>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <p className={`eyebrow flex items-center gap-2 ${light ? 'text-brand-soft' : 'text-brand'}`}>
      <Leaf />
      {children}
    </p>
  )
}

export function Pains() {
  const t = useT()
  const p = t.pains
  return (
    <section aria-label={p.eyebrow} className="py-28 sm:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow>{p.eyebrow}</Eyebrow>
            </Reveal>
            <MaskText className="display mt-6 text-[clamp(1.9rem,3.5vw,3rem)]" lines={[p.title, <em key="e">{p.titleEm}</em>]} />
            <Reveal delay={0.15} as="p" className="mt-7 max-w-md text-lg text-muted">
              {p.lead}
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <a href="#formulario" onClick={goToForm} className="btn-brand group">
                {t.ui.consult}
                <ArrowRight className="size-4 transition-transform duration-500 ease-premium group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {p.items.map((it, i) => (
            <Reveal key={i} as="li" className="border-t border-line py-7 last:border-b">
              <h3 className="text-xl font-semibold tracking-tight">{it.title}</h3>
              <p className="mt-2 max-w-lg text-muted">{it.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Treatments() {
  const t = useT()
  const tr = t.treatments
  const [active, setActive] = useState(0)
  const item = tr.items[active]
  const image = treatmentImages[item.id]

  const onKey = (e) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return
    e.preventDefault()
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1
    const next = (active + d + tr.items.length) % tr.items.length
    setActive(next)
    document.getElementById(`tab-${tr.items[next].id}`)?.focus()
  }

  return (
    <section id="tratamientos" aria-label={tr.eyebrow} className="bg-white py-28 sm:py-40">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>{tr.eyebrow}</Eyebrow>
            </Reveal>
            <MaskText className="display mt-6 text-[clamp(1.9rem,3.5vw,3rem)]" lines={[tr.title, <em key="e">{tr.titleEm}</em>]} />
          </div>
          <Reveal delay={0.15} as="p" className="max-w-md text-lg text-muted lg:col-span-4 lg:col-start-9">
            {tr.lead}
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label={tr.tablist}
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
            onKeyDown={onKey}
          >
            {tr.items.map((it, i) => {
              const selected = i === active
              return (
                <button
                  key={it.id}
                  id={`tab-${it.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${it.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative flex shrink-0 cursor-pointer items-center justify-between gap-6 rounded-2xl px-5 py-4 text-left transition-colors duration-300 lg:px-6 lg:py-6 ${
                    selected ? 'text-white' : 'text-ink hover:bg-porcelain'
                  }`}
                >
                  {selected && (
                    <motion.span layoutId="tab-bg" className="absolute inset-0 rounded-2xl bg-brand" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                  )}
                  <span className="relative flex items-center gap-4">
                    <span className="whitespace-nowrap text-[1rem] font-semibold lg:text-lg">{it.label}</span>
                  </span>
                  {it.badge && (
                    <span
                      className={`relative hidden whitespace-nowrap rounded-full px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wider sm:inline lg:hidden 2xl:inline ${
                        selected ? 'bg-white text-brand' : 'bg-brand-pale text-brand'
                      }`}
                    >
                      {it.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                id={`panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${item.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, ease }}
                className="grid overflow-hidden rounded-3xl border border-line bg-porcelain md:grid-cols-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[30rem]">
                  {image ? (
                    <motion.img
                      src={image}
                      alt={item.alt}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover"
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.2, ease }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-ink">
                      <ArchIllustration />
                    </div>
                  )}
                </div>
                <div className="flex flex-col p-8 sm:p-10">
                  <h3 className="display text-3xl">{item.title}</h3>
                  <p className="mt-5 text-muted">{item.text}</p>
                  <ul className="mt-8 grid gap-3.5">
                    {item.points.map((pt, i) => (
                      <motion.li
                        key={pt}
                        className="flex gap-3"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.06 }}
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span className="text-[0.98rem]">{pt}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <a href="#formulario" onClick={goToForm} className="btn-brand group mt-10 self-start md:mt-auto">
                    {t.ui.learnMore}
                    <ArrowRight className="size-4 transition-transform duration-500 ease-premium group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArchIllustration() {
  return (
    <svg viewBox="0 0 400 300" className="w-4/5" aria-hidden="true">
      <defs>
        <linearGradient id="ti-arch" x1="0" x2="1">
          <stop offset="0" stopColor="#5f6765" />
          <stop offset=".5" stopColor="#e6e9e8" />
          <stop offset="1" stopColor="#6f7775" />
        </linearGradient>
      </defs>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = Math.PI * (0.12 + (0.76 * i) / 11)
        const x = 200 - Math.cos(a) * 150
        const y = 70 + Math.sin(a) * 120
        return (
          <motion.rect
            key={i}
            x={x - 11}
            y={y - 15}
            width="22"
            height="30"
            rx="9"
            fill="#f3f3f0"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.04 }}
          />
        )
      })}
      {[0.2, 0.4, 0.6, 0.8].map((f, i) => {
        const a = Math.PI * (0.12 + 0.76 * f)
        const x = 200 - Math.cos(a) * 150
        const y = 70 + Math.sin(a) * 120 + 30
        return (
          <motion.rect
            key={f}
            x={x - 4}
            y={y}
            width="8"
            height="38"
            rx="2"
            fill="url(#ti-arch)"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ originY: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.8 + i * 0.08 }}
          />
        )
      })}
    </svg>
  )
}
