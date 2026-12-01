// Server-only payment helpers shared by the Stripe and PayPal routes.
//
// Flow: guest signs the contract → /booking-payment shows what's due now
// (50% deposit, or 100% if arriving within 14 days, or the remaining balance)
// → pays with Stripe or PayPal → we VERIFY the payment with Stripe/PayPal
// (never trusting the browser), record it on the booking's row in the
// Bookings sheet, and email both the guest and the team.

import Stripe from 'stripe'
import { Resend } from 'resend'
import properties from '@/data/properties'
import { getBookingByToken, recordPayment, villaNameToSlug } from '@/lib/appsScript'
import { paymentPlan, planFromBooking } from '@/lib/paymentPlan'
import { BRAND_NAME, contactEmail } from '@/lib/brand'
import { appBaseUrl } from '@/lib/siteUrl'
import { getPayPalAccessToken, PAYPAL_API_BASE } from '@/lib/paypal'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_missing', { apiVersion: '2024-04-10' })
const SITE = appBaseUrl()

export class PaymentError extends Error {}

function propertyNameFor(villa) {
  const slug = villaNameToSlug(villa)
  return { slug, name: properties.find(p => p.slug === slug)?.name || villa }
}

// Stripe's own record of what was already paid for this booking — a backstop
// in case the sheet hasn't recorded a payment yet. (Search can lag ~1 minute.)
async function stripePaidForToken(token) {
  if (!process.env.STRIPE_SECRET_KEY) return 0
  try {
    const res = await stripe.paymentIntents.search({
      query: `status:'succeeded' AND metadata['bookingToken']:'${String(token).replace(/'/g, '')}'`,
      limit: 20,
    })
    return res.data.reduce((sum, pi) => sum + (pi.amount_received || 0) / 100, 0)
  } catch (err) {
    console.error('Stripe payment search failed:', err.message)
    return 0
  }
}

// The single source of truth for "what does this booking owe right now".
export async function loadBookingState(token) {
  if (!token) throw new PaymentError('Missing booking link.')
  const booking = await getBookingByToken(token)
  if (booking.status === 'Expired') {
    // Unpaid website bookings are released automatically (Apps Script
    // releaseUnpaidWebsiteBookings) so the dates go back on sale.
    throw new PaymentError(booking.language === 'es'
      ? 'Este enlace de reserva expiró y las fechas se liberaron. Por favor reserva de nuevo en truqui.com o escríbenos por WhatsApp.'
      : 'This booking link has expired and the dates were released. Please book again on truqui.com or message us on WhatsApp.')
  }
  if (booking.status !== 'Completed') {
    throw new PaymentError('This booking has not finished signing yet.')
  }
  const sheetPaid = Number(booking.amountPaid) || 0
  const stripePaid = await stripePaidForToken(token)
  // Uses the Apps Script's own schedule for this booking (same as the signed contract)
  const plan = planFromBooking(booking, Math.max(sheetPaid, stripePaid))
  const { slug, name } = propertyNameFor(booking.villa)
  return {
    booking,
    plan,
    slug,
    propertyName: name,
    currency: booking.currency || 'MXN',
    lang: booking.language === 'es' ? 'es' : 'en',
  }
}

// What the confirmation page shows — built only from verified payment data.
function confirmation({ token, propertyName, checkin, checkout, currency, total, paidNow, paidBefore, kind, method, balanceDueDate, lang }) {
  const paidTotal = paidBefore + paidNow
  const remaining = Math.max(0, total - paidTotal)
  return {
    propertyName, checkin, checkout, currency, method, kind,
    paidNow, paidTotal, total, remaining, balanceDueDate,
    // Only the first payment is online; the team arranges any balance directly.
  }
}

// Record + email exactly once per payment reference. The sheet ignores a
// reference it has already recorded; if the sheet can't be reached we still
// email (callers make sure that only happens once per payment).
async function settle({ token, amount, currency, method, kind, reference, payerEmail, conf, lang, guestName }) {
  let recorded = null
  try {
    recorded = await recordPayment({ token, amount, currency, method, kind, reference, payerEmail })
  } catch (err) {
    console.error('recordPayment failed (payment is still valid — record it manually):', err.message, { token, amount, reference })
  }
  if (recorded?.duplicate) return
  await sendPaymentEmails({ conf, payerEmail, lang, guestName, reference, recordedOk: !!recorded?.recorded }).catch(err =>
    console.error('Payment email failed:', err.message)
  )
}

// ── Stripe ───────────────────────────────────────────────────────────────────

export async function createStripeCheckout(token) {
  const { booking, plan, propertyName, currency, lang } = await loadBookingState(token)
  if (plan.dueNow <= 0) throw new PaymentError(lang === 'es' ? 'Ya recibimos el pago de esta reserva. Nuestro equipo te contactará para el saldo, si aplica.' : 'We have already received the payment for this booking. Our team will contact you about any remaining balance.')

  const label = {
    deposit: lang === 'es' ? 'Depósito 50%' : '50% deposit',
    full: lang === 'es' ? 'Pago total' : 'Payment in full',
    balance: lang === 'es' ? 'Saldo restante' : 'Remaining balance',
  }[plan.kind]

  const meta = {
    bookingToken: token,
    kind: plan.kind,
    villa: booking.villa,
    checkIn: booking.checkin,
    checkOut: booking.checkout,
    total: String(plan.total),
    paidBefore: String(plan.amountPaid),
    balanceDueDate: plan.balanceDueDate,
    lang,
  }
  const prefix = lang === 'es' ? '/es' : ''

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    // Card page closes after 1 hour, so nobody can pay for a booking that the
    // Apps Script has meanwhile released for being unpaid.
    expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
    payment_method_types: ['card'],
    locale: lang === 'es' ? 'es' : 'en',
    line_items: [{
      quantity: 1,
      price_data: {
        currency: currency.toLowerCase(),
        unit_amount: Math.round(plan.dueNow * 100),
        product_data: {
          name: `${propertyName} — ${label}`,
          description: `${booking.checkin} → ${booking.checkout} · ${BRAND_NAME}`,
        },
      },
    }],
    metadata: meta,
    payment_intent_data: { metadata: meta, description: `${propertyName} ${label} (${booking.checkin})` },
    success_url: `${SITE}${prefix}/booking-confirmed?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE}${prefix}/booking-payment?token=${encodeURIComponent(token)}`,
  })
  return session.url
}

// Called from the confirmation page AND the Stripe webhook — whichever comes
// first does the recording/emailing; the other sees settled=1 and skips.
export async function processStripeSession(sessionId) {
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ['payment_intent'] })
  if (session.payment_status !== 'paid') throw new PaymentError('Payment not completed.')
  const m = session.metadata || {}
  const pi = session.payment_intent
  const paidNow = (session.amount_total || 0) / 100
  const lang = m.lang === 'es' ? 'es' : 'en'
  const { name: propertyName } = propertyNameFor(m.villa)

  const conf = confirmation({
    token: m.bookingToken, propertyName, checkin: m.checkIn, checkout: m.checkOut,
    currency: (session.currency || 'mxn').toUpperCase(), total: Number(m.total), paidNow,
    paidBefore: Number(m.paidBefore) || 0, kind: m.kind, method: 'card',
    balanceDueDate: m.balanceDueDate, lang,
  })

  if (pi && pi.metadata?.settled !== '1') {
    await stripe.paymentIntents.update(pi.id, { metadata: { settled: '1' } })
    await settle({
      token: m.bookingToken, amount: paidNow, currency: conf.currency, method: 'Stripe', kind: m.kind,
      reference: session.id, payerEmail: session.customer_details?.email, conf, lang,
      guestName: session.customer_details?.name,
    })
  }
  return conf
}

// ── PayPal ───────────────────────────────────────────────────────────────────

export async function createPayPalOrder(token) {
  const { booking, plan, propertyName, currency, lang } = await loadBookingState(token)
  if (plan.dueNow <= 0) throw new PaymentError(lang === 'es' ? 'Ya recibimos el pago de esta reserva. Nuestro equipo te contactará para el saldo, si aplica.' : 'We have already received the payment for this booking. Our team will contact you about any remaining balance.')
  const accessToken = await getPayPalAccessToken()
  const res = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [{
        description: `${propertyName} — ${booking.checkin} to ${booking.checkout} (${plan.kind})`.slice(0, 127),
        // token | kind | paid before | total — read back when verifying
        custom_id: [token, plan.kind, plan.amountPaid, plan.total].join('|'),
        amount: { currency_code: currency, value: plan.dueNow.toFixed(2) },
      }],
    }),
  })
  if (!res.ok) {
    console.error('PayPal create order failed:', await res.text())
    throw new Error('Failed to create PayPal order')
  }
  return (await res.json()).id
}

async function verifiedPayPalOrder(orderID, token) {
  const accessToken = await getPayPalAccessToken()
  const res = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(orderID)}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) throw new PaymentError('PayPal order not found.')
  const order = await res.json()
  const unit = order.purchase_units?.[0] || {}
  const [tok, kind, paidBefore, total] = String(unit.custom_id || '').split('|')
  if (tok !== token) throw new PaymentError('Payment does not match this booking.')
  return { order, unit, kind, paidBefore: Number(paidBefore) || 0, total: Number(total) || 0 }
}

export async function capturePayPalOrder(orderID, token) {
  const { booking, plan, propertyName, lang } = await loadBookingState(token)
  const { kind, paidBefore, total } = await verifiedPayPalOrder(orderID, token)

  const accessToken = await getPayPalAccessToken()
  const res = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(orderID)}/capture`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) {
    console.error('PayPal capture failed:', await res.text())
    throw new Error('Payment capture failed')
  }
  const capture = await res.json()
  const cap = capture.purchase_units?.[0]?.payments?.captures?.[0]
  const paidNow = Number(cap?.amount?.value)
  if (capture.status !== 'COMPLETED' || Math.abs(paidNow - plan.dueNow) > 1) {
    console.error('PayPal captured amount mismatch', { paidNow, expected: plan.dueNow, orderID })
    throw new PaymentError('Payment amount mismatch — please contact us.')
  }

  const conf = confirmation({
    token, propertyName, checkin: booking.checkin, checkout: booking.checkout,
    currency: cap.amount.currency_code, total: total || plan.total, paidNow, paidBefore,
    kind, method: 'paypal', balanceDueDate: plan.balanceDueDate, lang,
  })
  await settle({
    token, amount: paidNow, currency: conf.currency, method: 'PayPal', kind, reference: orderID,
    payerEmail: capture.payer?.email_address, conf, lang,
    guestName: [capture.payer?.name?.given_name, capture.payer?.name?.surname].filter(Boolean).join(' '),
  })
  return conf
}

// Confirmation page for PayPal: re-verify with PayPal (no trust in the URL).
export async function paypalConfirmation(orderID, token) {
  const { order, unit, kind, paidBefore, total } = await verifiedPayPalOrder(orderID, token)
  if (order.status !== 'COMPLETED') throw new PaymentError('Payment not completed.')
  const booking = await getBookingByToken(token)
  const { name: propertyName } = propertyNameFor(booking.villa)
  const cap = unit.payments?.captures?.[0]
  return confirmation({
    token, propertyName, checkin: booking.checkin, checkout: booking.checkout,
    currency: cap?.amount?.currency_code || unit.amount?.currency_code || 'MXN', total,
    paidNow: Number(cap?.amount?.value || unit.amount?.value || 0), paidBefore, kind, method: 'paypal',
    balanceDueDate: booking.balanceDueDate || paymentPlan({ total, checkin: booking.checkin }).balanceDueDate,
    lang: booking.language === 'es' ? 'es' : 'en',
  })
}

// ── Emails ───────────────────────────────────────────────────────────────────

const money = (n, cur) => {
  const v = Number(n)
  const c = Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2
  return `$${v.toLocaleString('en-US', { minimumFractionDigits: c, maximumFractionDigits: 2 })} ${cur}`
}
function dateLong(iso, lang) {
  if (!iso) return ''
  return new Date(iso + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
}

async function sendPaymentEmails({ conf, payerEmail, lang, guestName, reference, recordedOk }) {
  if (!process.env.RESEND_API_KEY) return
  const resend = new Resend(process.env.RESEND_API_KEY)
  const from = `${BRAND_NAME} <contact@truqui.com>`
  const team = contactEmail(lang)
  const es = lang === 'es'
  const kindLabel = {
    deposit: es ? 'Depósito (50%)' : 'Deposit (50%)',
    full: es ? 'Pago total' : 'Payment in full',
    balance: es ? 'Saldo' : 'Balance',
  }[conf.kind] || conf.kind

  const rows = [
    [es ? 'Villa' : 'Villa', conf.propertyName],
    [es ? 'Llegada' : 'Check-in', dateLong(conf.checkin, lang)],
    [es ? 'Salida' : 'Check-out', dateLong(conf.checkout, lang)],
    [es ? 'Pagado hoy' : 'Paid today', `${money(conf.paidNow, conf.currency)} · ${kindLabel}`],
    [es ? 'Total de la estancia' : 'Stay total', money(conf.total, conf.currency)],
    [es ? 'Saldo pendiente' : 'Balance remaining', conf.remaining > 0 ? `${money(conf.remaining, conf.currency)} — ${es ? 'vence el' : 'due by'} ${dateLong(conf.balanceDueDate, lang)}` : (es ? 'Pagado en su totalidad' : 'Paid in full')],
  ]
  const table = rows.map(([k, v]) => `<tr><td style="padding:8px 0;color:#82786A;font-size:13px;width:160px">${k}</td><td style="padding:8px 0;font-size:15px;color:#2A2621">${v}</td></tr>`).join('')
  const wrap = inner => `<div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#2A2621;background:#F6F2EB;padding:32px">
    <p style="letter-spacing:4px;font-size:12px;color:#8E6C48;margin:0 0 24px">TRUQUI COLLECTION</p>${inner}</div>`

  // Guest receipt (Stripe/PayPal also send their own payment receipt)
  if (payerEmail) {
    const balanceBlock = conf.remaining > 0
      ? `<p style="font-size:15px;line-height:1.6">${es
          ? `El saldo de <b>${money(conf.remaining, conf.currency)}</b> vence el <b>${dateLong(conf.balanceDueDate, lang)}</b>. Nuestro equipo se pondrá en contacto contigo para coordinar ese pago.`
          : `The remaining <b>${money(conf.remaining, conf.currency)}</b> is due by <b>${dateLong(conf.balanceDueDate, lang)}</b>. Our team will be in touch to arrange that payment with you.`}</p>`
      : ''
    await resend.emails.send({
      from, to: payerEmail, replyTo: team,
      subject: es ? `Pago recibido — ${conf.propertyName}` : `Payment received — ${conf.propertyName}`,
      html: wrap(`<h1 style="font-weight:normal;font-size:26px;margin:0 0 16px">${es ? '¡Gracias' : 'Thank you'}${guestName ? `, ${guestName.split(' ')[0]}` : ''}!</h1>
        <p style="font-size:15px;line-height:1.6">${es ? 'Recibimos tu pago. Tu reserva está confirmada.' : 'We received your payment. Your booking is confirmed.'}</p>
        <table style="width:100%;border-collapse:collapse;margin:20px 0">${table}</table>${balanceBlock}
        <p style="font-size:13px;color:#82786A">${es ? '¿Preguntas? Responde a este correo.' : 'Questions? Just reply to this email.'}</p>`),
    })
  }

  // Team notification
  await resend.emails.send({
    from, to: team, replyTo: payerEmail || undefined,
    subject: `${es ? 'Pago recibido' : 'Payment received'}: ${money(conf.paidNow, conf.currency)} — ${conf.propertyName} (${kindLabel})`,
    html: wrap(`<table style="width:100%;border-collapse:collapse">${table}
      <tr><td style="padding:8px 0;color:#82786A;font-size:13px">Method</td><td>${conf.method === 'card' ? 'Stripe (card)' : 'PayPal'} · ${reference}</td></tr>
      <tr><td style="padding:8px 0;color:#82786A;font-size:13px">Guest email</td><td>${payerEmail || '—'}</td></tr></table>
      ${recordedOk ? '' : '<p style="color:#9a3412;font-size:14px"><b>Not recorded in the Bookings sheet automatically</b> — please add this payment by hand.</p>'}`),
  })
}
