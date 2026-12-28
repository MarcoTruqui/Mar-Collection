import staticPricing, { ANNUAL_INCREASES, MXN_RATE as STATIC_MXN_RATE } from '@/data/pricing'
import { withYearlyRates } from '@/lib/pricingEngine'

// Published CSV of the pricing-config Google Sheet (the Truqui Collection pricing config sheet).
// File → Share → Publish to web → select this sheet → CSV.
const PRICING_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTgbnZjwK3v8CkRcLzYcbh4z5f40h_qdHVqXcSyvXl9b9NdEPmzHuYyKuDZ3weezC2TWWYDjSPhVgRG/pub?output=csv'
// The "Increases" tab of the same sheet (yearly % raise per pricing year).
const INCREASES_CSV_URL = `${PRICING_SHEET_CSV_URL}&gid=867639340&single=true`

function parseNum(val) {
  if (val === undefined || val === null) return null
  const n = Number(String(val).replace(/[^0-9.\-]/g, ''))
  return Number.isFinite(n) ? n : null
}

function parseCSV(text) {
  const lines = text.trim().split('\n')
  const rows = []
  for (const line of lines) {
    // Simple CSV split — handles quoted fields with commas
    const cols = []
    let current = ''
    let inQuote = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (ch === '"') { inQuote = !inQuote; continue }
      if (ch === ',' && !inQuote) { cols.push(current); current = ''; continue }
      current += ch
    }
    cols.push(current)
    rows.push(cols)
  }
  return rows
}

// Fetches and parses the pricing sheet into { rates: { [slug]: {low,high,peak,cleaningFee} }, mxnRate }.
// Returns null if the sheet isn't published yet — callers fall back to static config.
async function fetchPricingSheet() {
  if (!PRICING_SHEET_CSV_URL) return null
  const res = await fetch(PRICING_SHEET_CSV_URL, { cache: 'no-store' }) // always the current sheet, never a saved copy
  if (!res.ok) throw new Error(`Pricing sheet fetch failed: ${res.status}`)
  const text = await res.text()
  const rows = parseCSV(text).slice(1) // skip header row

  const rates = {}
  let mxnRate = null

  for (const cols of rows) {
    const key = cols[0]?.trim()
    if (!key) continue

    if (key.toLowerCase().startsWith('exchange rate')) {
      mxnRate = parseNum(cols[2])
      continue
    }

    // Informational row; the real percentages live in the "Increases" tab.
    if (key.toLowerCase().startsWith('annual increase')) continue

    const low = parseNum(cols[2])
    const high = parseNum(cols[3])
    const peak = parseNum(cols[4])
    const cleaningFee = parseNum(cols[5])
    if (low === null && high === null && peak === null) continue

    rates[key] = { low, high, peak, cleaningFee: cleaningFee ?? 0 }
  }

  return { rates, mxnRate }
}

// Reads the "Increases" tab into [{ year, percent }]. The first row is the base
// year, whose prices are the main tab's as they stand, so its % is ignored.
async function fetchIncreases() {
  const res = await fetch(INCREASES_CSV_URL, { cache: 'no-store' })
  if (!res.ok) throw new Error(`Increases tab fetch failed: ${res.status}`)
  const years = parseCSV(await res.text())
    .map(cols => ({ year: Number(cols[0]?.trim().match(/^(\d{4})-\d{2}$/)?.[1]), percent: parseNum(cols[1]) ?? 0 }))
    .filter(r => r.year)
    .sort((a, b) => a.year - b.year)
  if (!years.length) throw new Error('Increases tab has no pricing years')
  return years.slice(1)
}

// The live source of truth for pricing: the Google Sheet, merged over the
// static data/pricing.js config as a fallback. Falls back per-property and
// per-field (not all-or-nothing) so a blank cell or an unreachable sheet
// never breaks pricing — it just uses the last known-good value from code.
export async function getPricingConfig() {
  const [sheet, increases] = await Promise.all([
    fetchPricingSheet().catch(err => {
      console.error('Pricing sheet fetch error, falling back to static config:', err)
      return null
    }),
    fetchIncreases().catch(err => {
      console.error('Increases tab fetch error, falling back to static config:', err)
      return ANNUAL_INCREASES
    }),
  ])

  const rates = {}
  for (const slug of Object.keys(staticPricing)) {
    rates[slug] = { ...staticPricing[slug], ...(sheet?.rates?.[slug] ?? {}) }
  }
  // Include any slug that only exists in the sheet (new property added there first).
  for (const slug of Object.keys(sheet?.rates ?? {})) {
    if (!rates[slug]) rates[slug] = sheet.rates[slug]
  }

  const mxnRate = sheet?.mxnRate ?? STATIC_MXN_RATE

  return { rates: withYearlyRates(rates, increases), mxnRate }
}
