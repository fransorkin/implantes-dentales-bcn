// Tarjeta "Método": animación de una tomografía (CBCT) que muestra la planificación
// y colocación de un implante en cuatro pasos. Va dentro de la sección de preguntas frecuentes.
// Escrito con las funciones jsx/jsxs del runtime de React (equivalente a JSX).
import { useEffect, useMemo, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { useT } from '../i18n'

const easeRange = (t, a, b, c, d) => {
    let x = Math.min(1, Math.max(0, (t - a) / (b - a)))
    x = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2
    return c + (d - c) * x
  },
  linRange = (t, a, b, c, d) => c + (d - c) * Math.min(1, Math.max(0, (t - a) / (b - a))),
  ABUT = 'M183 284 L187 238 C187 234 189 232 193 232 H207 C211 232 213 234 213 238 L217 284 Z',
  CROWN = 'M165 272 C157 232 161 192 173 172 C185 157 215 157 227 172 C239 192 243 232 235 272 C222 281 178 281 165 272 Z',
  BODY = 'M178 282 H222 L218 440 C216 452 208 462 200 462 C192 462 184 452 182 440 Z',
  CREST = 'M0 284 C60 276 120 286 200 281 C280 276 340 286 400 282',
  CANAL = 'M0 498 C120 504 280 500 400 492'
function tooth(x, key) {
  const cr = `M${x - 34} 256 C${x - 39} 214 ${x - 37} 180 ${x - 27} 164 C${x - 15} 152 ${x + 15} 152 ${x + 27} 164 C${x + 37} 180 ${x + 39} 214 ${x + 34} 256 Z`,
    rt = `M${x - 29} 254 C${x - 27} 330 ${x - 20} 398 ${x - 7} 430 C${x - 3} 437 ${x + 3} 437 ${x + 7} 430 C${x + 20} 398 ${x + 27} 330 ${x + 29} 254 Z`,
    pu = `M${x - 12} 206 C${x - 13} 190 ${x + 13} 190 ${x + 12} 206 L${x + 5} 300 L${x + 2} 424 L${x - 2} 424 L${x - 5} 300 Z`
  return jsxs(
    'g',
    {
      children: [
        jsxs('g', {
          clipPath: 'url(#ctBoneClip)',
          children: [
            jsx('path', {
              d: rt,
              fill: 'none',
              stroke: '#c4c4c4',
              strokeWidth: '9',
            }),
            jsx('path', {
              d: rt,
              fill: 'none',
              stroke: '#1e1e1e',
              strokeWidth: '5',
            }),
          ],
        }),
        jsx('path', { d: rt, fill: '#a8a8a8' }),
        jsx('path', { d: cr, fill: '#f0f0f0' }),
        jsx('path', {
          d: cr,
          fill: '#ababab',
          transform: `translate(${x} 224) scale(.72 .76) translate(${-x} -224)`,
        }),
        jsx('path', { d: pu, fill: '#3a3a3a' }),
      ],
    },
    key,
  )
}
function implant(ph) {
  const th = []
  for (let y = 292 + ph; y < 448; y += 12) {
    const w = 22 - ((y - 282) / 158) * 4.5
    th.push(
      jsx(
        'path',
        {
          d: `M${200 - w + 1} ${y - 4} L${200 - w - 6} ${y + 1} L${200 - w + 1} ${y + 4} Z M${200 + w - 1} ${y - 1} L${200 + w + 6} ${y + 4} L${200 + w - 1} ${y + 7} Z`,
        },
        String(y),
      ),
    )
  }
  return jsxs('g', {
    fill: '#f7f7f7',
    children: [
      jsx('path', { d: BODY }),
      ...th,
      jsx('rect', {
        x: '177',
        y: '279',
        width: '46',
        height: '9',
        fill: '#ffffff',
      }),
      jsx('rect', {
        x: '194',
        y: '279',
        width: '12',
        height: '60',
        fill: '#d2d2d2',
        opacity: '.6',
      }),
    ],
  })
}
function CtSvg({ t, label }) {
  const sy = linRange(t, 0.2, 3.4, 110, 520),
    rv = t < 3.4 ? sy : 520,
    so = linRange(t, 0.1, 0.3, 0, 1) * (1 - linRange(t, 3.3, 3.7, 0, 1)),
    po = easeRange(t, 4.2, 5, 0, 1) * (1 - easeRange(t, 11, 11.8, 0, 1)),
    gd = easeRange(t, 7.9, 8.5, 0, 1) * (1 - easeRange(t, 11, 11.6, 0, 1)),
    iy = easeRange(t, 8.6, 11, -250, 0),
    io = linRange(t, 8.5, 8.9, 0, 1),
    ay = easeRange(t, 12, 12.9, -170, 0),
    ao = linRange(t, 11.9, 12.2, 0, 1),
    cy = easeRange(t, 13, 14.2, -190, 0),
    co = linRange(t, 12.9, 13.2, 0, 1),
    sk = linRange(t, 10.8, 11.4, 0, 0.55),
    fd = 1 - linRange(t, 15.3, 16, 0, 1),
    ph = (((-iy * 0.4) % 12) + 12) % 12,
    sl = Math.round(40 + ((sy - 110) / 410) * 90),
    seed = Math.floor(t * 10) % 40,
    cyan = '#5fd0ff',
    amb = '#ffb547',
    mono = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'
  return jsxs('svg', {
    viewBox: '0 110 400 410',
    preserveAspectRatio: 'xMidYMid slice',
    role: 'img',
    'aria-label': label,
    children: [
      jsxs('defs', {
        children: [
          jsxs('filter', {
            id: 'ctBone',
            x: '0',
            y: '0',
            width: '1',
            height: '1',
            children: [
              jsx('feTurbulence', {
                type: 'fractalNoise',
                baseFrequency: '0.03 0.055',
                numOctaves: '4',
                seed: '11',
                result: 'n',
              }),
              jsx('feColorMatrix', {
                in: 'n',
                type: 'matrix',
                values: '1.9 0 0 0 -.38 1.9 0 0 0 -.38 1.9 0 0 0 -.38 0 0 0 0 1',
                result: 'g',
              }),
              jsx('feBlend', {
                in: 'g',
                in2: 'SourceGraphic',
                mode: 'multiply',
                result: 'b',
              }),
              jsx('feComposite', {
                in: 'b',
                in2: 'SourceGraphic',
                operator: 'in',
              }),
            ],
          }),
          jsx('filter', {
            id: 'ctSoft',
            children: jsx('feGaussianBlur', { stdDeviation: '.7' }),
          }),
          jsx('filter', {
            id: 'ctBloom',
            x: '-40%',
            y: '-40%',
            width: '180%',
            height: '180%',
            children: jsx('feGaussianBlur', { stdDeviation: '5' }),
          }),
          jsxs('filter', {
            id: 'ctGrain',
            x: '0',
            y: '0',
            width: '1',
            height: '1',
            children: [
              jsx('feTurbulence', {
                type: 'fractalNoise',
                baseFrequency: '.95',
                numOctaves: '1',
                seed: String(seed),
                stitchTiles: 'stitch',
              }),
              jsx('feColorMatrix', { type: 'saturate', values: '0' }),
            ],
          }),
          jsxs('radialGradient', {
            id: 'ctVig',
            cx: '.5',
            cy: '.5',
            r: '.72',
            children: [
              jsx('stop', {
                offset: '.55',
                stopColor: '#000',
                stopOpacity: '0',
              }),
              jsx('stop', {
                offset: '1',
                stopColor: '#000',
                stopOpacity: '.85',
              }),
            ],
          }),
          jsxs('linearGradient', {
            id: 'ctScan',
            x1: '0',
            y1: '0',
            x2: '0',
            y2: '1',
            children: [
              jsx('stop', {
                offset: '0',
                stopColor: '#b9d4f7',
                stopOpacity: '0',
              }),
              jsx('stop', {
                offset: '1',
                stopColor: '#b9d4f7',
                stopOpacity: '.28',
              }),
            ],
          }),
          jsxs('linearGradient', {
            id: 'ctStreak',
            x1: '0',
            x2: '1',
            children: [
              jsx('stop', { offset: '0', stopColor: '#000', stopOpacity: '0' }),
              jsx('stop', {
                offset: '.38',
                stopColor: '#000',
                stopOpacity: '.55',
              }),
              jsx('stop', {
                offset: '.5',
                stopColor: '#000',
                stopOpacity: '0',
              }),
              jsx('stop', {
                offset: '.62',
                stopColor: '#000',
                stopOpacity: '.55',
              }),
              jsx('stop', { offset: '1', stopColor: '#000', stopOpacity: '0' }),
            ],
          }),
          jsx('clipPath', {
            id: 'ctReveal',
            children: jsx('rect', {
              x: '0',
              y: '0',
              width: '400',
              height: String(rv),
            }),
          }),
          jsx('clipPath', {
            id: 'ctBoneClip',
            children: jsx('path', { d: CREST + ' L400 520 L0 520 Z' }),
          }),
        ],
      }),
      jsx('rect', {
        x: '0',
        y: '110',
        width: '400',
        height: '410',
        fill: '#030405',
      }),
      jsxs('g', {
        opacity: fd,
        children: [
          jsxs('g', {
            clipPath: 'url(#ctReveal)',
            children: [
              jsxs('g', {
                filter: 'url(#ctSoft)',
                children: [
                  jsx('path', {
                    d: 'M0 240 C40 234 70 252 120 254 C150 255 170 248 200 251 C230 254 250 255 280 254 C330 252 360 234 400 240 L400 520 L0 520 Z',
                    fill: '#1d2023',
                  }),
                  jsx('path', {
                    d: CREST + ' L400 520 L0 520 Z',
                    fill: '#b4b4b4',
                    filter: 'url(#ctBone)',
                  }),
                  jsx('path', {
                    d: CREST,
                    fill: 'none',
                    stroke: '#d4d4d4',
                    strokeWidth: '3',
                    opacity: '.85',
                  }),
                  jsx('path', {
                    d: CANAL,
                    fill: 'none',
                    stroke: '#bdbdbd',
                    strokeWidth: '18',
                    opacity: '.7',
                  }),
                  jsx('path', {
                    d: CANAL,
                    fill: 'none',
                    stroke: '#202020',
                    strokeWidth: '13',
                  }),
                  jsx('path', {
                    d: 'M0 518 C120 524 280 524 400 516',
                    fill: 'none',
                    stroke: '#dadada',
                    strokeWidth: '10',
                  }),
                  tooth(42, 't1'),
                  tooth(121, 't2'),
                  tooth(279, 't3'),
                  tooth(358, 't4'),
                ],
              }),
              jsx('rect', {
                x: '0',
                y: '360',
                width: '400',
                height: '22',
                fill: 'url(#ctStreak)',
                opacity: sk,
              }),
              jsxs('g', {
                transform: `translate(0 ${iy})`,
                opacity: io,
                children: [
                  jsx('g', {
                    filter: 'url(#ctBloom)',
                    opacity: '.5',
                    children: implant(ph),
                  }),
                  implant(ph),
                ],
              }),
              jsx('g', {
                transform: `translate(0 ${ay})`,
                opacity: ao,
                children: jsx('path', { d: ABUT, fill: '#e6e6e6' }),
              }),
              jsxs('g', {
                transform: `translate(0 ${cy})`,
                opacity: co,
                children: [
                  jsx('path', {
                    d: CROWN,
                    fill: '#cfcfcf',
                    filter: 'url(#ctBloom)',
                    opacity: '.35',
                  }),
                  jsx('path', {
                    d: CROWN,
                    fill: '#d9d9d9',
                    stroke: '#f2f2f2',
                    strokeWidth: '2',
                  }),
                  jsx('path', {
                    d: CROWN,
                    fill: '#bdbdbd',
                    transform: 'translate(200 222) scale(.6 .62) translate(-200 -222)',
                    opacity: '.6',
                  }),
                ],
              }),
            ],
          }),
          jsxs('g', {
            opacity: po,
            fontFamily: mono,
            fontSize: '10',
            children: [
              jsx('path', {
                d: BODY,
                fill: cyan,
                fillOpacity: '.1',
                stroke: cyan,
                strokeDasharray: '4 3',
              }),
              jsx('line', {
                x1: '200',
                y1: '150',
                x2: '200',
                y2: '470',
                stroke: cyan,
                strokeDasharray: '2 5',
                opacity: '.8',
              }),
              jsx('path', {
                d: 'M230 282 H242 M230 462 H242 M236 282 V462',
                stroke: cyan,
                fill: 'none',
              }),
              jsx('text', {
                x: '246',
                y: '372',
                fill: cyan,
                textAnchor: 'middle',
                transform: 'rotate(-90 246 372)',
                children: '13 mm',
              }),
              jsx('path', {
                d: 'M177 274 H223 M177 270 V278 M223 270 V278',
                stroke: cyan,
                fill: 'none',
              }),
              jsx('text', {
                x: '200',
                y: '265',
                fill: cyan,
                textAnchor: 'middle',
                children: 'Ø 4.1',
              }),
              jsx('path', {
                d: CANAL,
                fill: 'none',
                stroke: amb,
                strokeDasharray: '5 4',
                strokeWidth: '1.2',
              }),
              jsx('path', {
                d: 'M196 464 H204 M200 464 V492 M196 492 H204',
                stroke: amb,
                fill: 'none',
              }),
              jsx('text', {
                x: '208',
                y: '482',
                fill: amb,
                children: '2.5 mm',
              }),
            ],
          }),
          jsxs('g', {
            opacity: gd,
            children: [
              jsx('path', {
                d: 'M10 150 C60 138 140 140 200 141 C260 140 340 138 390 150 L390 166 C340 156 260 158 200 158 C140 158 60 156 10 166 Z',
                fill: '#9fb3c4',
                fillOpacity: '.22',
                stroke: '#9fb3c4',
                strokeOpacity: '.45',
              }),
              jsx('rect', {
                x: '187',
                y: '132',
                width: '26',
                height: '32',
                rx: '2',
                fill: 'none',
                stroke: '#eeeeee',
                strokeWidth: '3',
              }),
              jsx('line', {
                x1: '200',
                y1: '132',
                x2: '200',
                y2: '462',
                stroke: cyan,
                strokeDasharray: '6 4',
                opacity: '.75',
              }),
            ],
          }),
          jsxs('g', {
            opacity: so,
            children: [
              jsx('rect', {
                x: '0',
                y: String(sy - 46),
                width: '400',
                height: '46',
                fill: 'url(#ctScan)',
              }),
              jsx('rect', {
                x: '0',
                y: String(sy - 1),
                width: '400',
                height: '2',
                fill: '#cfe2fb',
              }),
            ],
          }),
        ],
      }),
      jsx('rect', {
        x: '0',
        y: '110',
        width: '400',
        height: '410',
        filter: 'url(#ctGrain)',
        opacity: '.12',
        style: { mixBlendMode: 'screen' },
      }),
      jsx('rect', {
        x: '0',
        y: '110',
        width: '400',
        height: '410',
        fill: 'url(#ctVig)',
      }),
      jsxs('g', {
        fontFamily: mono,
        fontSize: '9.5',
        fill: '#8ea4bc',
        letterSpacing: '.6',
        children: [
          jsx('text', { x: '14', y: '128', children: 'CBCT · SAGITTAL' }),
          jsx('text', { x: '14', y: '141', children: `SLICE ${sl}/180` }),
          jsx('text', {
            x: '386',
            y: '128',
            textAnchor: 'end',
            children: 'W 4000 · L 800',
          }),
          jsx('text', {
            x: '386',
            y: '141',
            textAnchor: 'end',
            children: 'VOXEL 0.15 mm',
          }),
          jsx('path', {
            d: 'M16 506 H85 M16 502 V510 M85 502 V510 M50.5 504 V508',
            stroke: '#8ea4bc',
            fill: 'none',
          }),
          jsx('text', { x: '16', y: '497', children: '5 mm' }),
          jsx('path', {
            d: 'M6 124 V116 H14 M394 124 V116 H386 M6 506 V514 H14',
            stroke: '#8ea4bc',
            fill: 'none',
            opacity: '.5',
          }),
        ],
      }),
    ],
  })
}
// La animación dura 16 s (4 pasos de 4 s) y se repite. Solo avanza mientras la tarjeta está en pantalla.
const STEP_SECONDS = 4
const TOTAL_SECONDS = 16

export function MethodCard() {
  const m = useT().method
  const [time, setTime] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const timeRef = useRef(0)
  const cardRef = useRef(null)
  const reduce = useMemo(
    () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  useEffect(() => {
    const el = cardRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    // Con movimiento reducido se muestra el último fotograma, sin animar
    if (reduce && timeRef.current === 0) {
      timeRef.current = TOTAL_SECONDS - 1
      setTime(timeRef.current)
    }
    if (reduce || paused || !visible) return
    let raf
    let last = performance.now()
    const tick = (now) => {
      timeRef.current = (timeRef.current + Math.min(0.1, Math.max(0, (now - last) / 1000))) % TOTAL_SECONDS
      last = now
      setTime(timeRef.current)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [paused, visible, reduce])

  const step = Math.min(3, Math.floor(time / STEP_SECONDS))
  const current = m.steps[step]
  const goToStep = (n) => {
    timeRef.current = reduce ? n * STEP_SECONDS + 3.9 : n * STEP_SECONDS + 0.001
    setTime(timeRef.current)
  }
  const progress = (n) => (n < step ? 100 : n > step ? 0 : Math.min(100, ((time - n * STEP_SECONDS) / STEP_SECONDS) * 100))

  return (
    <div id="metodo" ref={cardRef} className="ct-card">
      <p className="ct-eyebrow">{m.eyebrow}</p>
      <p className="ct-title">
        {m.title} <em>{m.titleEm}</em>
      </p>
      <div className="ct-screen">
        <CtSvg t={time} label={m.svgLabel} />
        <button type="button" className="ct-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play' : 'Pause'}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M4 2.5v11l9-5.5z' : 'M4 2.5h3v11H4zM9 2.5h3v11H9z'} />
          </svg>
        </button>
      </div>
      <div className="ct-steps">
        {m.steps.map((s, n) => (
          <button
            key={s.k}
            type="button"
            className="ct-seg"
            onClick={() => goToStep(n)}
            aria-label={`${s.k} · ${s.title}`}
            aria-current={n === step ? 'step' : undefined}
          >
            <span>
              <i style={{ width: `${progress(n)}%` }} />
            </span>
          </button>
        ))}
      </div>
      <div className="ct-cap">
        <small>{current.k} / 04</small>
        <h3>{current.title}</h3>
        <p>{current.text}</p>
      </div>
    </div>
  )
}
