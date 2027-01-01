'use client'

import Image from 'next/image'
import Link from '@/components/LocaleLink'
import { notFound } from 'next/navigation'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import properties from '@/data/properties'
import BookingWidget from '@/components/BookingWidget'
import PropertyCard from '@/components/PropertyCard'
import { useLanguage } from '@/lib/LanguageContext'
import { getFromRate } from '@/lib/fromRate'
import Calendar from '@/components/Calendar'
import InquiryForm from '@/components/InquiryForm'
import PuntaMitaClub from '@/components/PuntaMitaClub'

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '523221355153'

// Full-screen photo viewer. The page behind is darkened AND blurred so the
// photo is the only thing in focus; solid round arrow buttons (always visible
// against any photo); keyboard ←/→/Esc; swipe on phones; thumbnail strip on
// larger screens.
function GalleryLightbox({ images, startIndex, onClose, propertyName }) {
  const [current, setCurrent] = useState(startIndex)
  const touchX = useRef(null)
  const thumbsRef = useRef(null)
  const n = images.length
  const prev = () => setCurrent(i => (i - 1 + n) % n)
  const next = () => setCurrent(i => (i + 1) % n)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    // Freeze the page behind the viewer while it's open
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [n, onClose]) // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the active thumbnail in view, and pre-load the neighbours
  useEffect(() => {
    thumbsRef.current?.querySelector(`[data-i="${current}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' })
    ;[images[(current + 1) % n], images[(current - 1 + n) % n]].forEach(src => { const im = new window.Image(); im.src = src })
  }, [current, images, n])

  const arrow = 'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/95 text-navy shadow-[0_4px_20px_rgba(0,0,0,0.35)] flex items-center justify-center hover:bg-white hover:scale-105 transition'

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xl flex flex-col"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${propertyName} photos`}
    >
      {/* Top bar: counter + close */}
      <div className="flex items-center justify-between px-4 md:px-8 pt-4 md:pt-6 text-white">
        <p className="text-[12px] tracking-[0.2em] text-white/80">{current + 1} / {n}</p>
        <button
          onClick={onClose}
          className="w-11 h-11 rounded-full bg-white/95 text-navy flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.35)] hover:bg-white transition"
          aria-label="Close"
        >
          <X size={20} strokeWidth={1.75} />
        </button>
      </div>

      {/* Photo */}
      <div
        className="relative flex-1 mx-2 md:mx-24 my-3 md:my-5"
        onClick={e => e.stopPropagation()}
        onTouchStart={e => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
          touchX.current = null
        }}
      >
        <Image
          key={images[current]}
          src={images[current]}
          alt={`${propertyName} — photo ${current + 1}`}
          fill
          className="object-contain animate-[fadeIn_250ms_ease-out]"
          sizes="(max-width: 768px) 100vw, 85vw"
          priority
        />
      </div>

      <button onClick={e => { e.stopPropagation(); prev() }} className={`${arrow} left-3 md:left-6`} aria-label="Previous photo">
        <ChevronLeft size={24} strokeWidth={1.75} />
      </button>
      <button onClick={e => { e.stopPropagation(); next() }} className={`${arrow} right-3 md:right-6`} aria-label="Next photo">
        <ChevronRight size={24} strokeWidth={1.75} />
      </button>

      {/* Thumbnails (tablets and up) */}
      <div
        ref={thumbsRef}
        className="hidden md:flex gap-2 overflow-x-auto px-8 pb-6 justify-start [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onClick={e => e.stopPropagation()}
      >
        {images.map((src, i) => (
          <button
            key={src}
            data-i={i}
            onClick={() => setCurrent(i)}
            className={`relative shrink-0 w-20 h-14 overflow-hidden transition ${i === current ? 'ring-2 ring-white opacity-100' : 'opacity-45 hover:opacity-80'}`}
            aria-label={`Photo ${i + 1}`}
          >
            <Image src={src} alt="" fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>
    </div>
  )
}

const UI = {
  en: {
    photos: n => `View all ${n} photos`,
    from: 'From',
    night: 'night',
    overview: 'The house',
    amenities: 'What’s here',
    availability: 'Availability',
    ask: name => `Ask about ${name}`,
    askText: 'Questions, flexible dates or a larger group? Write to us and we reply within 24 hours.',
    whatsapp: 'Or message us on WhatsApp',
    more: place => `More in ${place}`,
    checkDates: 'Check dates',
    reserve: 'Reserve',
  },
  es: {
    photos: n => `Ver las ${n} fotos`,
    from: 'Desde',
    night: 'noche',
    overview: 'La casa',
    amenities: 'Lo que hay',
    availability: 'Disponibilidad',
    ask: name => `Consulta sobre ${name}`,
    askText: '¿Preguntas, fechas flexibles o un grupo grande? Escríbenos y te respondemos en 24 horas.',
    whatsapp: 'O escríbenos por WhatsApp',
    more: place => `Más en ${place}`,
    checkDates: 'Ver fechas',
    reserve: 'Reservar',
  },
}

export default function PropertyDetailPage({ params }) {
  const { slug } = params
  const { t, lang, formatPrice, rates } = useLanguage()
  const u = UI[lang] || UI.en
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [bookedRanges, setBookedRanges] = useState([])
  const [showBar, setShowBar] = useState(false)
  const bookRef = useRef(null)

  useEffect(() => {
    fetch('/api/availability', { cache: 'no-store' })
      .then(r => r.json())
      .then(data => setBookedRanges(data[slug] || []))
      .catch(() => {})
  }, [slug])

  // Phone: a slim "Reserve" bar stays at the bottom whenever the booking box
  // itself is off-screen, so booking is always one tap away.
  useEffect(() => {
    const el = bookRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => {
      setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight)
    }, { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Lift the WhatsApp bubble above the bar while the bar is visible (phones only).
  useEffect(() => {
    const isPhone = window.matchMedia('(max-width: 1023px)').matches
    document.documentElement.style.setProperty('--wa-offset', showBar && isPhone ? '68px' : '0px')
    return () => document.documentElement.style.setProperty('--wa-offset', '0px')
  }, [showBar])

  const property = properties.find(p => p.slug === slug)
  if (!property) notFound()

  const displayRate = getFromRate(rates, property.slug, property.nightlyRate)
  const whatsappMsg = lang === 'es'
    ? `¡Hola! Me interesa ${property.name} (${property.location}). ¿Me ayudan con disponibilidad y precios?`
    : `Hi! I'm interested in ${property.name} (${property.location}). Could you help me check availability and pricing?`
  const amenities = lang === 'es' && property.amenitiesEs ? property.amenitiesEs : property.amenities
  const specs = [
    property.studio ? (lang === 'es' ? 'Estudio' : 'Studio') : `${property.bedrooms} ${t.property.bedrooms.toLowerCase()}`,
    `${property.bathrooms} ${t.property.bathrooms.toLowerCase()}`,
    `${t.property.maxGuests.toLowerCase()} ${property.maxGuests}`,
  ]

  function scrollToBook() {
    bookRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="pt-[78px] md:pt-[86px] pb-20 lg:pb-0">
      {/* ── GALLERY ──────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto md:px-6 lg:px-10 md:pt-6">
        {/* Desktop mosaic */}
        <div className="relative hidden md:grid grid-cols-4 grid-rows-2 gap-1.5 h-[62vh] min-h-[460px] max-h-[640px]">
          <button className="col-span-2 row-span-2 relative overflow-hidden" onClick={() => setLightboxIndex(0)}>
            <Image
              src={property.images[0].replace('/upload/', '/upload/w_1600,q_auto,f_auto/')}
              alt={`${property.name}`}
              fill
              className="object-cover hover:scale-[1.02] transition-transform duration-[1200ms]"
              priority
              unoptimized
              sizes="50vw"
            />
          </button>
          {property.images.slice(1, 5).map((img, i) => (
            <button key={i} className="relative overflow-hidden" onClick={() => setLightboxIndex(i + 1)}>
              <Image src={img} alt={`${property.name} ${i + 2}`} fill className="object-cover hover:scale-[1.03] transition-transform duration-[1200ms]" sizes="25vw" />
            </button>
          ))}
          <button
            onClick={() => setLightboxIndex(0)}
            className="absolute bottom-5 right-5 bg-bone text-navy text-[11px] uppercase tracking-[0.16em] px-4 py-2.5 hover:bg-white transition-colors"
          >
            {u.photos(property.images.length)}
          </button>
        </div>

        {/* Phone: swipeable full-width photos */}
        <div className="md:hidden relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {property.images.slice(0, 12).map((img, i) => (
              <button key={i} className="relative shrink-0 w-full aspect-[4/3] snap-start" onClick={() => setLightboxIndex(i)}>
                <Image src={img} alt={`${property.name} ${i + 1}`} fill className="object-cover" sizes="100vw" priority={i === 0} />
              </button>
            ))}
          </div>
          <span className="absolute bottom-3 right-3 bg-bone/90 text-navy text-[10px] tracking-[0.16em] px-2.5 py-1 pointer-events-none">
            1 / {property.images.length} · {lang === 'es' ? 'desliza' : 'swipe'}
          </span>
        </div>
      </section>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={property.images}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          propertyName={property.name}
        />
      )}

      {/* ── TITLE ────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-7 md:pt-12">
        <nav className="hidden md:flex gap-2 text-[12px] text-navy/45 mb-6">
          <Link href="/properties" className="hover:text-navy">{t.properties.title}</Link>
          <span>/</span>
          <span>{property.location}</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-10">
          <div>
            <p className="eyebrow mb-3">
              {property.location}
              {property.isNew && <span className="ml-3 text-navy">· {lang === 'es' ? 'Nuevo' : 'New'}</span>}
            </p>
            <h1 className="font-serif text-[44px] md:text-7xl leading-[0.95] text-navy">{property.name}</h1>
            <p className="text-[14px] text-navy/60 mt-4">
              {specs.join('  ·  ')}
              {property.sleeping && <span className="block md:inline md:before:content-['·'] md:before:mx-2">{property.sleeping}</span>}
            </p>
          </div>
          <div className="hidden md:block text-right shrink-0">
            <span className="text-[11px] uppercase tracking-label text-navy/50 block mb-1">{u.from}</span>
            <span className="font-serif text-4xl text-navy">{formatPrice(displayRate)}</span>
            <span className="text-navy/50 text-sm ml-1">/ {u.night}</span>
          </div>
        </div>
      </section>

      {/* ── BOOKING + DETAILS ────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-6 md:pt-12 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Booking — on phones it comes right after the title */}
          <div className="lg:col-span-4 lg:col-start-9 lg:row-start-1 order-first lg:order-none">
            <div ref={bookRef} id="book" className="scroll-mt-24 lg:sticky lg:top-28">
              <BookingWidget property={property} />
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-7 lg:row-start-1">
            <div className="border-t border-navy/15 pt-10">
              <p className="eyebrow mb-4">{u.overview}</p>
              <p className="text-navy/80 text-[17px] leading-[1.8] font-light whitespace-pre-line">
                {lang === 'es' && property.descriptionEs ? property.descriptionEs : property.description}
              </p>
            </div>

            {property.location === 'Punta Mita' && <PuntaMitaClub lang={lang} />}

            <div className="border-t border-navy/15 pt-10 mt-14">
              <p className="eyebrow mb-6">{u.amenities}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
                {amenities.map(a => (
                  <li key={a} className="text-navy/80 text-[15px] py-3 border-b border-navy/10">{a}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-navy/15 pt-10 mt-14">
              <p className="eyebrow mb-6">{u.availability}</p>
              <div className="bg-linen p-5 md:p-7">
                <Calendar bookedRanges={bookedRanges} lang={lang} monthsToShow={2} />
              </div>
            </div>

            <div id="inquire" className="border-t border-navy/15 pt-10 mt-14 scroll-mt-24">
              <h2 className="font-serif text-3xl md:text-4xl text-navy mb-3">{u.ask(property.name)}</h2>
              <p className="text-navy/60 text-[15px] mb-7">{u.askText}</p>
              <InquiryForm property={property} />
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 text-[13px] text-navy/70 underline underline-offset-4 decoration-navy/30 hover:text-navy"
              >
                {u.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </section>

      <SimilarProperties current={property} title={u.more(property.location)} />

      {/* Phone: sticky reserve bar */}
      <div
        className={`lg:hidden fixed left-0 right-0 bottom-0 z-40 bg-bone border-t border-navy/15 px-5 py-3 flex items-center justify-between gap-4 transition-transform duration-300 ${
          showBar ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="leading-tight">
          <span className="text-[11px] text-navy/55">{u.from} </span>
          <span className="font-serif text-xl text-navy">{formatPrice(displayRate)}</span>
          <span className="text-[11px] text-navy/55"> / {u.night}</span>
        </div>
        <button onClick={scrollToBook} className="bg-navy text-bone text-[12px] uppercase tracking-[0.18em] px-6 py-3">
          {u.reserve}
        </button>
      </div>
    </div>
  )
}

function SimilarProperties({ current, title }) {
  const similar = properties
    .filter(p => p.slug !== current.slug && p.location === current.location)
    .slice(0, 3)

  if (similar.length === 0) return null

  return (
    <section className="bg-linen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <h2 className="font-serif text-4xl md:text-5xl text-navy mb-10">{title}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {similar.map(p => <PropertyCard key={p.slug} property={p} />)}
        </div>
      </div>
    </section>
  )
}
