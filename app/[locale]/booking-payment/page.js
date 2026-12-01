'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { PayPalButtons, PayPalScriptProvider, FUNDING } from '@paypal/react-paypal-js'
import { useLanguage } from '@/lib/LanguageContext'
import { AlertCircle } from 'lucide-react'

const COPY = {
  en: {
    eyebrow: 'Secure payment',
    titles: { deposit: 'Pay your deposit', full: 'Complete your payment', balance: 'Pay your balance', paid: 'Paid in full', depositPaid: 'Deposit received' },
    subs: {
      deposit: 'Your contract is signed. A deposit confirms your booking; the rest is due before arrival, as set out in your contract.',
      full: 'Your contract is signed. As your arrival is close, the full amount is due now to confirm your booking.',
      balance: 'Thank you for your deposit. Pay the remaining balance below.',
      paid: 'This booking is fully paid. We look forward to welcoming you.',
      depositPaid: 'Thank you — your deposit is received and your booking is confirmed. Our team will be in touch to arrange the remaining balance.',
    },
    stayTotal: 'Stay total', paidSoFar: 'Paid so far', dueNow: 'Due now',
    afterThis: 'Remaining after this payment', dueBy: 'due by',
    kindNow: { deposit: '50% deposit', full: 'Full payment', balance: 'Remaining balance' },
    card: 'Pay with card', processing: 'Processing…', orPaypal: 'or pay with PayPal',
    mxn: 'Charged in Mexican pesos (MXN). Your bank converts it if your card is in another currency.',
    secure: 'Payments are processed securely by Stripe and PayPal. We never see your card details.',
    failed: 'Payment could not start. Please try again.',
  },
  es: {
    eyebrow: 'Pago seguro',
    titles: { deposit: 'Paga tu depósito', full: 'Completa tu pago', balance: 'Paga tu saldo', paid: 'Pagado en su totalidad', depositPaid: 'Depósito recibido' },
    subs: {
      deposit: 'Tu contrato está firmado. Un depósito confirma tu reserva; el resto se paga antes de tu llegada, según tu contrato.',
      full: 'Tu contrato está firmado. Como tu llegada está cerca, el total se paga ahora para confirmar tu reserva.',
      balance: 'Gracias por tu depósito. Paga el saldo restante aquí.',
      paid: 'Esta reserva está pagada en su totalidad. Te esperamos con gusto.',
      depositPaid: 'Gracias — recibimos tu depósito y tu reserva está confirmada. Nuestro equipo se pondrá en contacto para coordinar el saldo.',
    },
    stayTotal: 'Total de la estancia', paidSoFar: 'Pagado hasta ahora', dueNow: 'A pagar ahora',
    afterThis: 'Saldo después de este pago', dueBy: 'vence el',
    kindNow: { deposit: 'Depósito 50%', full: 'Pago total', balance: 'Saldo restante' },
    card: 'Pagar con tarjeta', processing: 'Procesando…', orPaypal: 'o paga con PayPal',
    mxn: 'El cargo se hace en pesos mexicanos (MXN). Si tu tarjeta es de otra moneda, tu banco hace la conversión.',
    secure: 'Los pagos se procesan de forma segura con Stripe y PayPal. Nunca vemos los datos de tu tarjeta.',
    failed: 'No se pudo iniciar el pago. Inténtalo de nuevo.',
  },
}

const money = (n, cur) => {
  const v = Number(n)
  const c = Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2
  return `$${v.toLocaleString('en-US', { minimumFractionDigits: c, maximumFractionDigits: 2 })} ${cur}`
}
function fmt(dateStr, lang) {
  if (!dateStr) return ''
  return new Date(dateStr + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function BookingPaymentContent() {
  const { t, lang } = useLanguage()
  const c = COPY[lang] || COPY.en
  const params = useSearchParams()
  const token = params.get('token') || ''

  const [booking, setBooking] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [payError, setPayError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!token) { setLoadError(t.bookingPayment.notFound); return }
    fetch(`/api/booking-lookup?token=${encodeURIComponent(token)}`, { cache: 'no-store' })
      .then(r => r.json())
      .then(data => (data.error ? setLoadError(data.error) : setBooking(data)))
      .catch(() => setLoadError(t.bookingPayment.notFound))
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleStripe() {
    setLoading(true)
    setPayError('')
    try {
      const res = await fetch('/api/create-checkout-session-from-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else { setPayError(data.error || c.failed); setLoading(false) }
    } catch {
      setPayError(c.failed)
      setLoading(false)
    }
  }

  // Amount is decided entirely server-side from the signed contract.
  async function createPayPalOrder() {
    const res = await fetch('/api/paypal/create-order-from-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
    const data = await res.json()
    if (!data.id) throw new Error(data.error || 'Failed to create PayPal order')
    return data.id
  }

  async function onPayPalApprove(data) {
    const res = await fetch('/api/paypal/capture-order-from-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderID: data.orderID, token }),
    })
    const result = await res.json()
    if (result.status !== 'COMPLETED') {
      setPayError(result.error || c.failed)
      return
    }
    window.location.href = `${lang === 'es' ? '/es' : ''}/booking-confirmed?paypal=${encodeURIComponent(data.orderID)}&token=${encodeURIComponent(token)}`
  }

  const shell = children => (
    <div className="min-h-screen bg-linen flex items-center justify-center px-5 pt-28 pb-16">
      <div className="bg-bone border border-navy/10 max-w-md w-full p-7 sm:p-9">{children}</div>
    </div>
  )

  if (loadError) {
    return shell(
      <div className="text-center py-6">
        <AlertCircle size={32} strokeWidth={1.25} className="text-clay mx-auto mb-4" />
        <p className="text-navy/70 text-sm">{loadError}</p>
      </div>
    )
  }
  if (!booking) return shell(<p className="text-navy/50 text-sm text-center py-10">{t.bookingPayment.loading}</p>)

  const { plan, currency } = booking
  const row = (label, value, strong) => (
    <div className={`flex justify-between gap-4 ${strong ? 'text-navy' : 'text-navy/70'}`}>
      <span>{label}</span><span className={strong ? 'font-serif text-2xl' : ''}>{value}</span>
    </div>
  )

  return shell(
    <>
      <p className="eyebrow mb-3">{c.eyebrow}</p>
      <h1 className="font-serif text-navy text-3xl mb-2">{c.titles[plan.kind]}</h1>
      <p className="text-navy/60 text-sm leading-relaxed mb-7">{c.subs[plan.kind]}</p>

      <div className="border-y border-navy/15 py-5 mb-5 text-sm space-y-2.5">
        {row(t.bookingPayment.property, booking.propertyName)}
        {row(t.bookingPayment.checkIn, fmt(booking.checkin, lang))}
        {row(t.bookingPayment.checkOut, fmt(booking.checkout, lang))}
        {row(t.bookingPayment.guests, booking.numGuests)}
      </div>

      <div className="text-sm space-y-2.5 mb-6">
        {row(c.stayTotal, money(plan.total, currency))}
        {plan.amountPaid > 0 && row(c.paidSoFar, `− ${money(plan.amountPaid, currency)}`)}
        {plan.dueNow > 0 && (
          <div className="pt-3 border-t border-navy/15">
            {row(<span>{c.dueNow}<span className="block text-[11px] text-navy/50">{plan.kind === 'deposit' && plan.depositPct ? (lang === 'es' ? `Depósito ${plan.depositPct}%` : `${plan.depositPct}% deposit`) : c.kindNow[plan.kind]}</span></span>, money(plan.dueNow, currency), true)}
          </div>
        )}
        {plan.balanceAfterThis > 0 && (
          <p className="text-[13px] text-navy/55 pt-1">
            {c.afterThis}: {money(plan.balanceAfterThis, currency)} · {c.dueBy} {fmt(plan.balanceDueDate, lang)}
          </p>
        )}
      </div>

      {plan.dueNow > 0 && (
        <>
          {payError && (
            <div className="flex items-start gap-2 bg-clay/10 border border-clay/30 px-4 py-3 mb-4 text-sm text-[#7a3f26]">
              <AlertCircle size={16} strokeWidth={1.5} className="mt-0.5 flex-shrink-0" />
              <span>{payError}</span>
            </div>
          )}

          <button
            onClick={handleStripe}
            disabled={loading}
            className="w-full bg-navy text-bone text-[12px] uppercase tracking-[0.18em] py-4 hover:bg-gold transition-colors disabled:opacity-50"
          >
            {loading ? c.processing : `${c.card} · ${money(plan.dueNow, currency)}`}
          </button>

          {/* PayPal shows only once the server has a PayPal Client ID configured */}
          {booking.paypalClientId && (
            <>
              <p className="text-center text-[11px] uppercase tracking-label text-navy/45 my-4">{c.orPaypal}</p>
              <PayPalScriptProvider options={{ clientId: booking.paypalClientId, currency: currency || 'MXN', locale: lang === 'es' ? 'es_MX' : 'en_US' }}>
                <PayPalButtons
                  fundingSource={FUNDING.PAYPAL}
                  style={{ layout: 'horizontal', color: 'gold', shape: 'rect', label: 'paypal', height: 44, tagline: false }}
                  createOrder={createPayPalOrder}
                  onApprove={onPayPalApprove}
                  onError={() => setPayError(c.failed)}
                />
              </PayPalScriptProvider>
            </>
          )}

          <p className="text-[12px] text-navy/50 leading-relaxed mt-5">{c.mxn}</p>
          <p className="text-[12px] text-navy/50 leading-relaxed mt-2">{c.secure}</p>
        </>
      )}
    </>
  )
}

export default function BookingPaymentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-linen" />}>
      <BookingPaymentContent />
    </Suspense>
  )
}
