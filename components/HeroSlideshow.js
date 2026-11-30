'use client'

import { useEffect, useState } from 'react'
import Link from '@/components/LocaleLink'

// Homepage hero: the four signature villas, crossfading every few seconds with
// a very slow zoom. Each slide's caption links to that villa. Photos come from
// Cloudinary at the right size for the screen: a portrait crop on phones
// (g_auto keeps the interesting part in frame), full width on computers.
const CDN = 'https://res.cloudinary.com/dwutnv1bb/image/upload'
const SLIDES = [
  { id: 'girasol_04',  name: 'Villa Girasol',     place: 'Bucerías',   slug: 'villa-girasol' },
  { id: 'palmas_01',   name: 'Palmas 8',          place: 'Punta Mita', slug: 'palmas-8' },
  { id: 'terrazas_03', name: 'Las Terrazas G-32', place: 'Punta Mita', slug: 'terrazas-g32' },
  { id: 'turquesa_03', name: 'Villa Turquesa',    place: 'Bucerías',   slug: 'villa-turquesa' },
]
const phone   = id => `${CDN}/c_fill,g_auto,w_1080,h_1440,q_auto:good,f_auto/${id}.jpg`
const desktop = id => `${CDN}/c_fill,g_auto,w_1920,h_1200,q_auto:good,f_auto/${id}.jpg`

const HOLD_MS = 6500   // time each villa stays on screen
const FADE_MS = 1600   // crossfade length

export default function HeroSlideshow({ lang = 'en' }) {
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false) // start cycling only after first paint

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setReady(true)
    const t = setInterval(() => setActive(i => (i + 1) % SLIDES.length), HOLD_MS)
    return () => clearInterval(t)
  }, [])

  // Warm the browser cache for the next slide so the fade never shows a gap
  useEffect(() => {
    const next = SLIDES[(active + 1) % SLIDES.length]
    const img = new Image()
    img.src = window.innerWidth < 768 ? phone(next.id) : desktop(next.id)
  }, [active])

  const current = SLIDES[active]

  return (
    <>
      {SLIDES.map((s, i) => (
        <picture
          key={s.id}
          className="absolute inset-0"
          style={{ opacity: i === active ? 1 : 0, transition: `opacity ${FADE_MS}ms ease-in-out` }}
          aria-hidden={i !== active}
        >
          <source media="(max-width: 767px)" srcSet={phone(s.id)} />
          <img
            src={desktop(s.id)}
            alt={`${s.name}, ${s.place}`}
            fetchPriority={i === 0 ? 'high' : 'low'}
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover will-change-transform"
            style={{
              transform: ready && i === active ? 'scale(1.07)' : 'scale(1)',
              transition: `transform ${HOLD_MS + FADE_MS}ms linear`,
            }}
          />
        </picture>
      ))}

      {/* Caption: which villa this is — tap to open it */}
      <Link
        href={`/properties/${current.slug}`}
        className="absolute z-20 right-5 top-[92px] md:top-auto md:right-10 md:bottom-[136px] text-right group"
      >
        <span className="block text-[10px] uppercase tracking-label text-white/80 text-contour">
          {current.place}
        </span>
        <span className="block font-serif text-xl md:text-2xl text-white text-contour group-hover:underline underline-offset-4 decoration-1">
          {current.name} <span aria-hidden>→</span>
        </span>
        <span className="flex justify-end gap-1.5 mt-2.5" aria-hidden>
          {SLIDES.map((s, i) => (
            <span key={s.id} className={`h-px transition-all duration-700 ${i === active ? 'w-6 bg-white' : 'w-3 bg-white/45'}`} />
          ))}
        </span>
        <span className="sr-only">{lang === 'es' ? 'Ver villa' : 'View villa'}</span>
      </Link>
    </>
  )
}
