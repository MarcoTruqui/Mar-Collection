// Maps our site's property slugs to the exact villa name strings your
// Apps Script's VILLA_GROUPS/VILLAS expect. Keep in sync if either side adds
// a property.
const SLUG_TO_VILLA_NAME = {
  'villa-girasol': 'Girasol',
  'villa-jaguar': 'Jaguar',
  'villa-turquesa': 'Turquesa',
  'villa-pelicano': 'Pelicano',
  'villa-perico': 'Perico',
  'villa-zenzontle': 'Zenzontle',
  'palmas-8': 'Palmas',
  'terrazas-g32': 'Terrazas',
  'zantamar-205b': 'Zantamar 205',
  'zantamar-303d': 'Zantamar 303',
  'zantamar-304d': 'Zantamar 304',
  'zantamar-305d': 'Zantamar 305',
  'zantamar-306d': 'Zantamar 306',
  'zantamar-403d': 'Zantamar 403',
  'zantamar-th7': 'Zantamar TH7',
  'alik-a11': 'ALIK A11',
}

const VILLA_NAME_TO_SLUG = Object.fromEntries(
  Object.entries(SLUG_TO_VILLA_NAME).map(([slug, villa]) => [villa, slug])
)

export function slugToVillaName(slug) {
  return SLUG_TO_VILLA_NAME[slug] || null
}

export function villaNameToSlug(villa) {
  return VILLA_NAME_TO_SLUG[villa] || null
}

async function callAppsScript(payload) {
  const url = process.env.APPS_SCRIPT_URL
  const apiKey = process.env.APPS_SCRIPT_API_KEY
  if (!url || !apiKey) {
    throw new Error('Apps Script integration is not configured yet (APPS_SCRIPT_URL / APPS_SCRIPT_API_KEY).')
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, apiKey }),
    cache: 'no-store', // this reads/mutates live booking state — never cache it
  })
  if (!res.ok) throw new Error(`Apps Script request failed: ${res.status}`)

  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return data
}

// Creates a "Pending" row in the Bookings sheet and returns the guest contract
// link. The price/currency passed here becomes the locked, authoritative
// amount for this booking — the payment step later charges exactly this,
// never a freshly recalculated price.
export async function createBookingLink({ villa, price, currency, checkin, checkout, numGuests, language }) {
  return callAppsScript({
    villa,
    price: String(price),
    agreedPrice: String(price),
    currency,
    checkin,
    checkout,
    numGuests: String(numGuests),
    language,
  })
}

// Fetches the authoritative locked booking details for a token — used right
// before charging a card, so the amount charged can never drift from what's
// actually in the signed contract.
export async function getBookingByToken(token) {
  if (isDevTestToken(token)) return devTestBooking(token)
  return callAppsScript({ action: 'getBooking', token })
}

// Records the guest's online payment (the deposit, or the full amount if
// arrival is close) on the booking's row via the Apps Script's existing
// `markPaid` action: writes "Paid" + method/amount/currency/txn id/date in the
// Payment columns and syncs the payment to Stays. Only ONE payment per booking
// is taken online (the balance is collected by the team), so markPaid's
// overwrite-style cells are fine. Returns { recorded } / { duplicate }.
export async function recordPayment({ token, amount, currency, method, kind, reference, payerEmail }) {
  if (isDevTestToken(token)) return devTestRecord(token, amount, reference)
  const res = await callAppsScript({
    action: 'markPaid',
    token,
    amount: String(amount),
    currency,
    method,            // "Stripe" | "PayPal"
    txnId: reference,  // Stripe checkout session id / PayPal order id
    kind,              // deposit | full | balance
    payerEmail: payerEmail || '',
  })
  if (res?.duplicate) return { duplicate: true }
  return { recorded: !!res?.success }
}

// Guest portal ("My booking"): looks up a DIRECT reservation by its Stays code
// (Reservaciones "Código") + the guest's last name. The Apps Script reads the
// Reservaciones tab for the stay and Saldos Marco for payments, and returns
// only a safe summary — or { notFound: true } for any mismatch.
export async function guestLookup({ code, lastName }) {
  if (process.env.NODE_ENV !== 'production' && /^DEV/i.test(String(code || ''))) {
    return devGuestReservation(code, lastName)
  }
  return callAppsScript({ action: 'guestLookup', code, lastName })
}

// Local-only sample reservations for the portal: code DEV01 (deposit paid,
// balance pending) or DEV02 (paid in full), last name "Test".
function devGuestReservation(code, lastName) {
  if (String(lastName || '').trim().toLowerCase() !== 'test') return { notFound: true }
  const full = /^DEV02$/i.test(code)
  return {
    code: String(code).toUpperCase(),
    guestFirstName: 'Ana',
    villa: 'Girasol',
    checkin: '2027-02-10',
    checkout: '2027-02-13',
    guests: 6,
    status: 'confirmed',
    currency: 'MXN',
    total: 98753,
    paid: full ? 98753 : 49376.5,
    pending: full ? 0 : 49376.5,
    payments: full
      ? [{ date: '2026-12-01', amount: 49376.5, method: 'Stripe' }, { date: '2027-01-20', amount: 49376.5, method: 'Transferencia' }]
      : [{ date: '2026-12-01', amount: 49376.5, method: 'Stripe' }],
  }
}

// ── Local testing only ───────────────────────────────────────────────────────
// Tokens starting with "devtest-" are fake bookings that exist only while
// running `next dev` on this computer, so the payment flow can be tested
// end-to-end with Stripe/PayPal TEST keys without touching the real Bookings
// sheet. Disabled in production builds (Vercel), where NODE_ENV=production.
function isDevTestToken(token) {
  return process.env.NODE_ENV !== 'production' && String(token || '').startsWith('devtest-')
}
const devPayments = globalThis.__devTestPayments || (globalThis.__devTestPayments = {})
function devTestBooking(token) {
  // devtest-soon-… → arrival in 10 days (pays 100%); otherwise ~10 weeks out
  const days = token.includes('-soon') ? 10 : 72
  const checkin = new Date(Date.now() + days * 86400000).toISOString().slice(0, 10)
  const checkout = new Date(Date.now() + (days + 3) * 86400000).toISOString().slice(0, 10)
  const paid = Object.values(devPayments[token] || {}).reduce((s, a) => s + a, 0)
  // Mimics the Apps Script's getBooking schedule for a 'half' plan
  // (50% at signing, 50% due 15 days before check-in; all now if closer).
  const price = 98753
  const due = new Date(new Date(checkin + 'T12:00:00').getTime() - 15 * 86400000).toISOString().slice(0, 10)
  const allNow = days <= 15
  return {
    status: 'Completed', villa: 'Girasol', price: String(price), currency: 'MXN',
    checkin, checkout, numGuests: 4, language: token.includes('-es') ? 'es' : 'en',
    amountPaid: String(paid), guestName: 'Test Guest', email: '', agentName: 'Website',
    paymentPlan: 'half',
    paymentType: allNow ? 'full' : 'deposit',
    amountDueNow: allNow ? price : 49376.5,
    balanceAmount: allNow ? 0 : 49376.5,
    balanceDueDate: allNow ? null : due,
    installments: allNow
      ? [{ amount: price, pct: 100, dueDate: null }]
      : [{ amount: 49376.5, pct: 50, dueDate: null }, { amount: 49376.5, pct: 50, dueDate: due }],
  }
}
function devTestRecord(token, amount, reference) {
  const book = devPayments[token] || (devPayments[token] = {})
  if (book[reference]) return { duplicate: true }
  book[reference] = Number(amount)
  return { recorded: true }
}

// Submits the guest's info, ID photo, and signature — same as clicking
// "Sign and submit" on the old Apps Script-hosted form, just invoked from our
// own site instead. Writes to the Bookings sheet, generates the contract PDF,
// and syncs to Stays exactly as before; nothing about that backend changes.
export async function submitContract(form) {
  return callAppsScript({ action: 'submitContract', ...form })
}
