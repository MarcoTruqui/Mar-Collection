'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from '@/components/LocaleLink'
import { useLanguage } from '@/lib/LanguageContext'

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '523221355153'
const STORE_KEY = 'truqui-my-booking'

const COPY = {
  en: {
    eyebrow: 'Guests',
    title: 'My booking',
    intro: 'Enter your last name and your reservation code to see your stay, its status and your payments.',
    lastName: 'Last name',
    code: 'Reservation code',
    codeHint: 'You’ll find it in your confirmation message (e.g. WR01J).',
    submit: 'View my booking',
    checking: 'Looking up…',
    notFound: 'We couldn’t find a reservation with those details. Please check your last name and code, or message us on WhatsApp.',
    unavailable: 'Our booking system is not responding right now. Please try again in a few minutes.',
    hello: name => (name ? `Hello, ${name}` : 'Your reservation'),
    status: { confirmed: 'Confirmed', cancelled: 'Cancelled' },
    villa: 'Villa', checkIn: 'Check-in', checkOut: 'Check-out', nights: 'Nights', guests: 'Guests',
    total: 'Stay total', paid: 'Paid', pending: 'Pending', paidInFull: 'Paid in full',
    payments: 'Payments received', noPayments: 'No payments recorded yet.',
    viewVilla: 'View the villa', help: 'Questions? Message us on WhatsApp', signOut: 'Look up another booking',
    checkInTime: 'from 3:00 pm', checkOutTime: 'by 11:00 am',
  },
  es: {
    eyebrow: 'Huéspedes',
    title: 'Mi reserva',
    intro: 'Escribe tu apellido y tu código de reserva para ver tu estancia, su estado y tus pagos.',
    lastName: 'Apellido',
    code: 'Código de reserva',
    codeHint: 'Lo encuentras en tu mensaje de confirmación (ej. WR01J).',
    submit: 'Ver mi reserva',
    checking: 'Buscando…',
    notFound: 'No encontramos una reserva con esos datos. Revisa tu apellido y código, o escríbenos por WhatsApp.',
    unavailable: 'Nuestro sistema de reservas no responde en este momento. Inténtalo de nuevo en unos minutos.',
    hello: name => (name ? `Hola, ${name}` : 'Tu reserva'),
    status: { confirmed: 'Confirmada', cancelled: 'Cancelada' },
    villa: 'Villa', checkIn: 'Llegada', checkOut: 'Salida', nights: 'Noches', guests: 'Huéspedes',
    total: 'Total de la estancia', paid: 'Pagado', pending: 'Pendiente', paidInFull: 'Pagado en su totalidad',
    payments: 'Pagos recibidos', noPayments: 'Aún no hay pagos registrados.',
    viewVilla: 'Ver la villa', help: '¿Preguntas? Escríbenos por WhatsApp', signOut: 'Consultar otra reserva',
    checkInTime: 'a partir de las 3:00 pm', checkOutTime: 'antes de las 11:00 am',
  },
}

const money = (n, cur) => {
  const v = Number(n)
  const c = Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2
  return `$${v.toLocaleString('en-US', { minimumFractionDigits: c, maximumFractionDigits: 2 })} ${cur}`
}
function fmt(iso, lang, opts = { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) {
  if (!iso) return ''
  const d = new Date(String(iso).slice(0, 10) + 'T12:00:00')
  return isNaN(d) ? String(iso) : d.toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', opts)
}
function nights(a, b) {
  const n = Math.round((new Date(String(b).slice(0, 10)) - new Date(String(a).slice(0, 10))) / 86400000)
  return n > 0 ? n : null
}

export default function MyBookingPage() {
  const { lang } = useLanguage()
  const c = COPY[lang] || COPY.en
  const [lastName, setLastName] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [res, setRes] = useState(null)

  // Stay "logged in" while this browser tab is open
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null')
      if (saved) setRes(saved)
    } catch {}
  }, [])

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const r = await fetch('/api/guest-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lastName, code }),
      })
      const data = await r.json()
      if (data.error) {
        setError(data.error === 'unavailable' ? c.unavailable : c.notFound)
      } else {
        setRes(data)
        try { sessionStorage.setItem(STORE_KEY, JSON.stringify(data)) } catch {}
      }
    } catch {
      setError(c.unavailable)
    } finally {
      setLoading(false)
    }
  }

  function signOut() {
    setRes(null)
    setCode('')
    try { sessionStorage.removeItem(STORE_KEY) } catch {}
  }

  const input = 'w-full border-0 border-b border-navy/25 bg-transparent px-0 py-2.5 text-[16px] text-navy focus:outline-none focus:ring-0 focus:border-navy transition-colors placeholder:text-navy/30 rounded-none'
  const label = 'block text-[10px] uppercase tracking-label text-navy/50 mb-1'

  // ── Log-in form ────────────────────────────────────────────────────────────
  if (!res) {
    return (
      <div className="min-h-screen bg-linen pt-28 md:pt-36 pb-20 px-5">
        <div className="max-w-md mx-auto">
          <p className="eyebrow mb-3">{c.eyebrow}</p>
          <h1 className="font-serif text-5xl text-navy leading-none mb-4">{c.title}</h1>
          <p className="text-navy/65 text-[15px] leading-relaxed mb-10">{c.intro}</p>

          <form onSubmit={submit} className="bg-bone border border-navy/10 p-7 space-y-7">
            <div>
              <label className={label} htmlFor="ln">{c.lastName}</label>
              <input id="ln" className={input} value={lastName} onChange={e => setLastName(e.target.value)} autoComplete="family-name" required />
            </div>
            <div>
              <label className={label} htmlFor="code">{c.code}</label>
              <input
                id="code"
                className={`${input} uppercase tracking-[0.12em]`}
                value={code}
                onChange={e => setCode(e.target.value.toUpperCase())}
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                required
              />
              <p className="text-[12px] text-navy/45 mt-2">{c.codeHint}</p>
            </div>
            {error && <p className="text-[14px] text-[#7a3f26] bg-clay/10 border border-clay/30 px-4 py-3">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full !py-4">
              {loading ? c.checking : c.submit}
            </button>
          </form>

          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
            className="inline-block mt-6 text-[13px] text-navy/60 underline underline-offset-4 decoration-navy/30 hover:text-navy">
            {c.help}
          </a>
        </div>
      </div>
    )
  }

  // ── Reservation view ───────────────────────────────────────────────────────
  const n = nights(res.checkin, res.checkout)
  const statusKey = String(res.status || '').toLowerCase()
  const statusLabel = c.status[statusKey] || res.status
  const statusStyle = statusKey === 'confirmed'
    ? 'text-olive border-olive/40'
    : statusKey === 'cancelled' ? 'text-[#7a3f26] border-clay/40' : 'text-navy/70 border-navy/25'
  const row = (k, v, sub) => (
    <div className="flex justify-between gap-4 py-3 border-b border-navy/10 last:border-0">
      <span className="text-navy/55">{k}</span>
      <span className="text-navy text-right">{v}{sub && <span className="block text-[12px] text-navy/45">{sub}</span>}</span>
    </div>
  )

  return (
    <div className="min-h-screen bg-linen pt-24 md:pt-32 pb-20 px-5">
      <div className="max-w-2xl mx-auto">
        <p className="eyebrow mb-3">{c.title} · {res.code}</p>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-navy leading-none">{c.hello(res.guestFirstName)}</h1>
          <span className={`text-[11px] uppercase tracking-label border px-3 py-1.5 ${statusStyle}`}>{statusLabel}</span>
        </div>

        <div className="bg-bone border border-navy/10">
          {res.image && (
            <div className="relative aspect-[16/7] bg-sand">
              <Image src={res.image} alt={res.propertyName} fill className="object-cover" sizes="(max-width: 768px) 100vw, 672px" />
            </div>
          )}
          <div className="p-6 md:p-8">
            <p className="eyebrow mb-2">{res.location}</p>
            <h2 className="font-serif text-3xl text-navy mb-6">{res.propertyName}</h2>

            <div className="text-[15px] mb-8">
              {row(c.checkIn, fmt(res.checkin, lang), c.checkInTime)}
              {row(c.checkOut, fmt(res.checkout, lang), c.checkOutTime)}
              {n && row(c.nights, n)}
              {res.guests && row(c.guests, res.guests)}
            </div>

            {/* Money */}
            <div className="grid grid-cols-3 border-y border-navy/15">
              {[
                [c.total, money(res.total, res.currency)],
                [c.paid, money(res.paid, res.currency)],
                [c.pending, statusKey === 'cancelled' || res.pending == null ? '—' : res.pending > 0 ? money(res.pending, res.currency) : c.paidInFull],
              ].map(([k, v], i) => (
                <div key={k} className={`py-5 ${i > 0 ? 'pl-4 border-l border-navy/15' : 'pr-4'}`}>
                  <p className="text-[10px] uppercase tracking-label text-navy/50 mb-1.5">{k}</p>
                  <p className={`font-serif text-xl md:text-2xl ${i === 2 && res.pending > 0 ? 'text-[#7a3f26]' : 'text-navy'}`}>{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-label text-navy/50 mb-3">{c.payments}</p>
              {res.payments.length === 0 ? (
                <p className="text-navy/55 text-[14px]">{c.noPayments}</p>
              ) : (
                <ul className="text-[14px]">
                  {res.payments.map((p, i) => (
                    <li key={i} className="flex justify-between gap-4 py-2.5 border-b border-navy/10 last:border-0">
                      <span className="text-navy/70">
                        {fmt(p.date, lang, { day: 'numeric', month: 'short', year: 'numeric' })}
                        {p.method && <span className="text-navy/45"> · {p.method}</span>}
                      </span>
                      <span className="text-navy">{money(p.amount, p.currency || res.currency)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`${lang === 'es' ? 'Hola, tengo una pregunta sobre mi reserva' : 'Hi! I have a question about my booking'} ${res.code} (${res.propertyName}).`)}`}
            target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">{c.help}</a>
          {res.slug && <Link href={`/properties/${res.slug}`} className="btn-outline flex-1">{c.viewVilla}</Link>}
        </div>
        <button onClick={signOut} className="mt-6 text-[13px] text-navy/55 underline underline-offset-4 decoration-navy/30 hover:text-navy">
          {c.signOut}
        </button>
      </div>
    </div>
  )
}
