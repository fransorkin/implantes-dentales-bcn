import { motion } from 'motion/react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { stats, whatsappHref } from '../data'
import { useT } from '../i18n'
import { goToForm } from './Contact'
import { CountUp, ease } from './motion'

const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
})

const dotStrip = (side) => {
  const mask = `linear-gradient(${side === 'left' ? '90deg' : '270deg'},#000 0%,rgba(0,0,0,.75) 35%,transparent 100%)`
  return {
    position: 'absolute',
    top: 0,
    bottom: 0,
    [side]: 0,
    width: '24%',
    backgroundImage: 'radial-gradient(circle,rgba(140,215,255,.95) 1.3px,transparent 1.8px)',
    backgroundSize: '9px 9px',
    backgroundPosition: 'center',
    WebkitMaskImage: mask,
    maskImage: mask,
    filter: 'drop-shadow(0 0 3px rgba(111,208,255,.8))',
    zIndex: 2,
  }
}

const cornerBase = {
  position: 'absolute',
  width: '26px',
  height: '26px',
  borderColor: 'rgba(110,200,255,.95)',
  borderStyle: 'solid',
  zIndex: 3,
}

const corners = [
  { key: 'tl', style: { ...cornerBase, left: '14px', top: '14px', borderWidth: '2px 0 0 2px' } },
  { key: 'tr', style: { ...cornerBase, right: '14px', top: '14px', borderWidth: '2px 2px 0 0' } },
  { key: 'bl', style: { ...cornerBase, left: '14px', bottom: '14px', borderWidth: '0 0 2px 2px' } },
  { key: 'br', style: { ...cornerBase, right: '14px', bottom: '14px', borderWidth: '0 2px 2px 0' } },
]

export default function Hero() {
  const t = useT()
  const h = t.hero

  return (
    <section id="inicio" className="relative overflow-hidden bg-porcelain pt-28 sm:pt-32">
      <div className="pointer-events-none absolute -bottom-40 -right-32 size-[34rem] rounded-full bg-brand-pale" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-10 pb-14 lg:grid-cols-12 lg:gap-12 lg:pb-20">
        <div className="lg:col-span-7">
          <motion.p
            {...rise(0.05)}
            className="inline-flex items-center gap-2.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-leaf" />
            </span>
            {h.eyebrow}
          </motion.p>

          <motion.h1 {...rise(0.12)} className="display mt-6 text-[clamp(2.6rem,6vw,4.75rem)] font-bold">
            {h.title} {h.titleEm}
          </motion.h1>

          <motion.p {...rise(0.18)} className="mt-3 text-[clamp(1.35rem,2.6vw,2rem)] font-light italic text-brand">
            All-on-4 · All-on-6
          </motion.p>

          <motion.p {...rise(0.24)} className="mt-6 max-w-xl text-lg text-muted">
            {h.lead}
          </motion.p>

          <motion.div {...rise(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#formulario" onClick={goToForm} className="btn-brand group">
              {t.ui.consult}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href={whatsappHref(t.ui.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-outline-dark">
              <MessageCircle className="size-4" aria-hidden="true" />
              {t.ui.whatsapp}
            </a>
          </motion.div>

          <motion.p {...rise(0.36)} className="mt-5 text-sm text-muted">
            {t.ui.reassurance}
          </motion.p>
        </div>

        <motion.figure {...rise(0.2)} className="lg:col-span-5">
          {/* Marco futurista: borde degradado con brillo, esquinas tipo escáner y puntos laterales */}
          <div
            className="relative mx-auto max-w-md lg:max-w-none"
            style={{
              padding: '3px',
              borderRadius: '28px',
              background: 'linear-gradient(135deg,#6fd0ff,#1f6fd6 35%,#0b1640 60%,#3a8ee6 85%,#9fe0ff)',
              boxShadow:
                '0 0 0 1px rgba(111,208,255,.25),0 24px 60px rgba(31,111,214,.35),0 0 40px rgba(58,142,230,.35)',
            }}
          >
            <div className="relative overflow-hidden bg-ink" style={{ borderRadius: '25px' }}>
              <img
                src="/img/dr-diego-cirugia-doctor.jpg"
                alt={h.photoAlt}
                width="640"
                height="800"
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg,rgba(4,9,20,.35) 0%,rgba(4,9,20,0) 22%,rgba(4,9,20,0) 70%,rgba(4,9,20,.45) 100%)',
                  zIndex: 1,
                }}
              />
              {['left', 'right'].map((side) => (
                <span key={side} aria-hidden="true" style={dotStrip(side)} />
              ))}
              {corners.map((c) => (
                <span key={c.key} aria-hidden="true" style={c.style} />
              ))}
            </div>
          </div>
        </motion.figure>
      </div>

      <div className="relative border-t border-line bg-white">
        <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => {
            const st = h.stats[s.id]
            return (
              <div
                key={s.id}
                className={`py-7 sm:py-9 ${i % 2 ? 'border-l border-line pl-5 sm:pl-8' : 'pr-5'} ${i === 2 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${
                  i > 1 ? 'border-t border-line lg:border-t-0' : ''
                }`}
              >
                <dt className="sr-only">{st.label}</dt>
                <dd>
                  <span className="display flex items-baseline gap-2 text-3xl font-bold text-brand sm:text-4xl">
                    {st.kicker && <span className="text-sm font-medium text-muted">{st.kicker}</span>}
                    <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} plain={s.plain} />
                  </span>
                  <span className="mt-1.5 block max-w-[15rem] text-sm text-muted">{st.label}</span>
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
