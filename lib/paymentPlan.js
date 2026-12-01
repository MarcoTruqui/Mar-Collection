// Payment terms. The SOURCE OF TRUTH is the booking's payment schedule from
// the Apps Script (getBooking → amountDueNow / paymentType / balanceDueDate /
// installments, built by buildPaymentSchedule_ — the same schedule printed in
// the signed contract). planFromBooking() turns that into "what's due now",
// accounting for what's already been paid.
//
// paymentPlan() below is only a fallback if the script doesn't send a
// schedule; it mirrors the script's default for website bookings: 50% at
// signing, balance due 15 days before check-in, 100% up front if closer.

export const DEPOSIT_RATE = 0.5
export const BALANCE_DUE_DAYS = 15

const r2 = n => Math.round((Number(n) || 0) * 100) / 100

export function planFromBooking(booking, amountPaid = 0) {
  if (booking.amountDueNow === undefined || booking.amountDueNow === null || booking.amountDueNow === '') {
    return paymentPlan({ total: booking.price, checkin: booking.checkin, amountPaid })
  }
  const total = r2(booking.price)
  const paid = r2(amountPaid)
  const remaining = Math.max(0, r2(total - paid))
  const firstDue = r2(booking.amountDueNow)
  const inst = Array.isArray(booking.installments) ? booking.installments : []
  const balanceDueDate = booking.balanceDueDate || inst[inst.length - 1]?.dueDate || ''

  // Only the FIRST payment is taken online (Marco, 2026-11-30): the deposit,
  // or the full amount if arrival is close. Any later balance is collected by
  // the team directly, so once something is paid the website asks for nothing.
  let kind, dueNow
  if (remaining <= 0.5) { kind = 'paid'; dueNow = 0 }
  else if (paid <= 0) { kind = booking.paymentType === 'full' ? 'full' : 'deposit'; dueNow = Math.min(firstDue, remaining) }
  else { kind = 'depositPaid'; dueNow = 0 }

  return {
    total,
    deposit: firstDue,
    depositPct: inst[0]?.pct ?? null,
    amountPaid: paid,
    remaining,
    dueNow,
    kind,
    fullUpfront: booking.paymentType === 'full',
    balanceDueDate,
    balanceAfterThis: Math.max(0, r2(remaining - dueNow)),
    installments: inst,
  }
}

const DAY = 86400000

function toUTCDate(dateStr) {
  const [y, m, d] = String(dateStr).slice(0, 10).split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

// "Today" in the villas' own time zone, as YYYY-MM-DD
export function villaToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bahia_Banderas' })
}

export function addDays(dateStr, n) {
  return new Date(toUTCDate(dateStr) + n * DAY).toISOString().slice(0, 10)
}

// total, amountPaid in the booking currency (MXN). Returns everything the
// guest needs to see and the server needs to charge.
export function paymentPlan({ total, checkin, amountPaid = 0, today = villaToday() }) {
  total = Math.round(Number(total) || 0)
  amountPaid = Math.round(Number(amountPaid) || 0)

  const deposit = Math.round(total * DEPOSIT_RATE)
  const balanceDueDate = addDays(checkin, -BALANCE_DUE_DAYS)
  const daysToArrival = Math.round((toUTCDate(checkin) - toUTCDate(today)) / DAY)
  const fullUpfront = daysToArrival <= BALANCE_DUE_DAYS
  const remaining = Math.max(0, total - amountPaid)

  let kind, dueNow
  if (remaining <= 0) {
    kind = 'paid'; dueNow = 0
  } else if (amountPaid <= 0) {
    kind = fullUpfront ? 'full' : 'deposit'
    dueNow = fullUpfront ? total : deposit
  } else {
    kind = 'balance'; dueNow = remaining
  }

  return {
    total,
    deposit,
    amountPaid,
    remaining,
    dueNow,
    kind,                 // 'deposit' | 'full' | 'balance' | 'paid'
    fullUpfront,
    balanceDueDate,       // YYYY-MM-DD
    balanceAfterThis: Math.max(0, remaining - dueNow),
  }
}
