'use client'

import Link from '@/components/LocaleLink'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useLanguage } from '@/lib/LanguageContext'

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '523221355153'

const COPY = {
  en: {
    checking: 'Confirming your payment…',
    failed: 'We could not confirm this payment. If you were charged, please contact us and we will sort it out right away.',
    eyebrow: 'Payment received',
    title: { deposit: 'Your booking is confirmed', full: 'Your booking is confirmed', balance: 'Balance paid — thank you' },
    villa: 'Villa', checkIn: 'Check-in', checkOut: 'Check-out', paidNow: 'Paid today', stayTotal: 'Stay total',
    remaining: 'Balance remaining', dueBy: 'due by', paidInFull: 'Paid in full', method: 'Paid with',
    payBalance: 'Pay balance now', emailNote: 'A receipt is on its way to your email.',
    balanceNote: 'Our team will be in touch to arrange the remaining balance with you before it is due.',
    home: 'Return home', whatsapp: 'Message us on WhatsApp',
  },
  es: {
    checking: 'Confirmando tu pago…',
    failed: 'No pudimos confirmar este pago. Si se hizo el cargo, contáctanos y lo resolvemos de inmediato.',
    eyebrow: 'Pago recibido',
    title: { deposit: 'Tu reserva está confirmada', full: 'Tu reserva está confirmada', balance: 'Saldo pagado — gracias' },
    villa: 'Villa', checkIn: 'Llegada', checkOut: 'Salida', paidNow: 'Pagado hoy', stayTotal: 'Total de la estancia',
    remaining: 'Saldo pendiente', dueBy: 'vence el', paidInFull: 'Pagado en su totalidad', method: 'Pagado con',
    payBalance: 'Pagar saldo ahora', emailNote: 'Tu recibo va en camino a tu correo.',
    balanceNote: 'Nuestro equipo se pondrá en contacto contigo para coordinar el pago del saldo antes de la fecha límite.',
    home: 'Volver al inicio', whatsapp: 'Escríbenos por WhatsApp',
  },
}

const money = (n, cur) => {
  const v = Number(n)
  const c = Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2
  return `$${v.toLocaleString('en-US', { minimumFractionDigits: c, maximumFractionDigits: 2 })} ${cur}`
}
function fmt(dateStr, lang) {
  if (!dateStr) return ''
  return new Date(dateStr + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function ConfirmedContent() {
  const { lang } = useLanguage()
  const c = COPY[lang] || COPY.en
  const params = useSearchParams()
  const [conf, setConf] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const q = new URLSearchParams()
    if (params.get('session_id')) q.set('session_id', params.get('session_id'))
    if (params.get('paypal')) { q.set('paypal', params.get('paypal')); q.set('token', params.get('token') || '') }
    if (![...q.keys()].length) { setError(true); return }
    fetch(`/api/payment-confirmation?${q}`, { cache: 'no-store' })
      .then(r => r.json())
      .then(d => (d.error ? setError(true) : setConf(d)))
      .catch(() => setError(true))
  }, [params])

  const shell = children => (
    <div className="min-h-screen bg-linen flex items-center justify-center px-5 pt-28 pb-16">
      <div className="bg-bone border border-navy/10 max-w-lg w-full p-8 sm:p-10">{children}</div>
    </div>
  )

  const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

  if (error) {
    return shell(
      <div className="text-center">
        <p className="text-navy/70 text-[15px] leading-relaxed mb-6">{c.failed}</p>
        <a href={wa('Hi! I need help confirming my booking payment.')} target="_blank" rel="noopener noreferrer" className="btn-primary">{c.whatsapp}</a>
      </div>
    )
  }
  if (!conf) return shell(<p className="text-center text-navy/50 text-sm py-8">{c.checking}</p>)

  const row = (k, v) => (
    <div className="flex justify-between gap-4 py-2.5 border-b border-navy/10 last:border-0">
      <span className="text-navy/55">{k}</span><span className="text-navy text-right">{v}</span>
    </div>
  )

  return shell(
    <>
      <div className="w-12 h-12 rounded-full border border-olive/40 flex items-center justify-center mb-6">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6E6B4F" strokeWidth="1.6"><polyline points="20 6 9 17 4 12" /></svg>
      </div>
      <p className="eyebrow mb-3">{c.eyebrow}</p>
      <h1 className="font-serif text-4xl text-navy leading-tight mb-6">{c.title[conf.kind] || c.title.full}</h1>

      <div className="text-[14px] mb-6">
        {row(c.villa, conf.propertyName)}
        {row(c.checkIn, fmt(conf.checkin, lang))}
        {row(c.checkOut, fmt(conf.checkout, lang))}
        {row(c.paidNow, money(conf.paidNow, conf.currency))}
        {row(c.stayTotal, money(conf.total, conf.currency))}
        {row(c.remaining, conf.remaining > 0 ? `${money(conf.remaining, conf.currency)} · ${c.dueBy} ${fmt(conf.balanceDueDate, lang)}` : c.paidInFull)}
        {row(c.method, conf.method === 'paypal' ? 'PayPal' : 'Card (Stripe)')}
      </div>

      <p className="text-navy/60 text-[14px] leading-relaxed mb-2">{c.emailNote}</p>
      {conf.remaining > 0 && <p className="text-navy/60 text-[14px] leading-relaxed mb-6">{c.balanceNote}</p>}

      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <a
          href={wa(`Hi! I just paid for ${conf.propertyName} (${conf.checkin} – ${conf.checkout}).`)}
          target="_blank" rel="noopener noreferrer" className="btn-primary flex-1"
        >
          {c.whatsapp}
        </a>
      </div>
      <div className="text-center mt-6">
        <Link href="/" className="text-[13px] text-navy/55 underline underline-offset-4">{c.home}</Link>
      </div>
    </>
  )
}

export default function BookingConfirmedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-linen" />}>
      <ConfirmedContent />
    </Suspense>
  )
}
