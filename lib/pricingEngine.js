import { DISCOUNTS, PROMOS, SERVICE_FEE_PERCENT } from '@/data/pricing'

// Returns 'peak' | 'high' | 'low' for a given JS Date object.
// Dates here are plain calendar days held at midnight UTC (what
// new Date('YYYY-MM-DD') gives), so always read them with the UTC getters.
// The local ones shift every date back a day for visitors in the Americas.
// Peak takes priority over High (it's a subset of High season).
function getSeasonId(date) {
  const m = date.getUTCMonth() + 1 // 1-12
  const d = date.getUTCDate()

  // Peak: Dec 20 – Jan 5
  if ((m === 12 && d >= 20) || (m === 1 && d <= 5)) return 'peak'

  // High: Nov 1 – Apr 30
  if (m >= 11 || m <= 4) return 'high'

  // Low: May 1 – Oct 31
  return 'low'
}

// A pricing year runs Nov 1 – Oct 31 and is named by the year it starts in.
function getPricingYear(date) {
  return date.getUTCMonth() + 1 >= 11 ? date.getUTCFullYear() : date.getUTCFullYear() - 1
}

// Adds each future pricing year's rates to every property as
// byYear: { [startYear]: {low,high,peak} }. `increases` is a list of
// { year, percent } sorted by year. Increases compound, and are rounded once
// from the base price — the same way the sheet's "Rates by Year" tab does it.
export function withYearlyRates(rates, increases) {
  const out = {}
  for (const [slug, r] of Object.entries(rates)) {
    const byYear = {}
    let factor = 1
    for (const { year, percent } of increases) {
      factor *= 1 + percent / 100
      // toFixed absorbs floating-point dust so exact halves round up
      const raise = v => (v == null ? v : Math.round(Number((v * factor).toFixed(6))))
      byYear[year] = { low: raise(r.low), high: raise(r.high), peak: raise(r.peak) }
    }
    out[slug] = { ...r, byYear }
  }
  return out
}

// Nightly rate for one property on one date, or undefined/null if not set.
// Dates past the last listed year keep that last year's rates.
export function getNightlyRate(propRates, date) {
  return getYearRates(propRates, date)?.[getSeasonId(date)]
}

// Low-season rate of the pricing year a date falls in — the "From" price.
export function getLowSeasonRate(propRates, date) {
  return getYearRates(propRates, date)?.low
}

function getYearRates(propRates, date) {
  if (!propRates) return undefined
  const pricingYear = getPricingYear(date)
  const year = Object.keys(propRates.byYear ?? {})
    .map(Number)
    .filter(y => y <= pricingYear)
    .sort((a, b) => b - a)[0]
  return year ? propRates.byYear[year] : propRates
}

// Calculate total pricing for a stay.
// `rates` is the { [slug]: {low,high,peak,cleaningFee} } table from
// lib/pricingSheet.js (Google Sheet merged over static fallback config).
// Returns: { nightlyBreakdown, averageRate, subtotal, discount, promoDiscount, cleaningFee, serviceFee, total, nights, weeklyDiscount, activePromo, seasonSummary }
export function calculateStayPrice(rates, slug, checkIn, checkOut, fallbackRate, fallbackCleaning) {
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const nights = Math.max(0, Math.round((end - start) / 86400000))

  if (nights === 0) return null

  const propRates = rates?.[slug]
  const cleaningFee = propRates?.cleaningFee ?? fallbackCleaning

  // Sum per-night rates
  let subtotal = 0
  const seasonNights = { peak: 0, high: 0, low: 0 }
  const seasonRates = {}

  for (let i = 0; i < nights; i++) {
    const d = new Date(start)
    d.setUTCDate(d.getUTCDate() + i)
    const sid = getSeasonId(d)
    const rate = getNightlyRate(propRates, d) ?? fallbackRate
    seasonRates[sid] ??= rate
    subtotal += rate
    seasonNights[sid]++
  }

  // No discounts of any kind during peak season — if any night of the stay
  // falls in peak, the weekly-stay discount and promos are skipped entirely.
  const isPeakStay = seasonNights.peak > 0

  // Weekly discount
  let weeklyDiscount = 0
  if (!isPeakStay && nights >= DISCOUNTS.weekly.minNights) {
    weeklyDiscount = Math.round(subtotal * DISCOUNTS.weekly.percent / 100)
  }

  // Active promo discount (applied after weekly)
  let promoDiscount = 0
  let activePromo = null
  const afterWeekly = subtotal - weeklyDiscount

  if (!isPeakStay) {
    for (const promo of PROMOS) {
      if (!promo.active) continue
      if (promo.minNights && nights < promo.minNights) continue
      // Check if the primary season of the stay matches
      const primarySeason = Object.entries(seasonNights).sort((a, b) => b[1] - a[1])[0][0]
      if (promo.seasonId && promo.seasonId !== primarySeason) continue
      promoDiscount = Math.round(afterWeekly * promo.percent / 100)
      activePromo = promo
      break // only one promo at a time
    }
  }

  const nightSubtotalAfterDiscounts = afterWeekly - promoDiscount

  // Flat service fee applied to every booking, every property, every season —
  // a percentage of the nightly total after discounts, before cleaning fee.
  const serviceFee = Math.round(nightSubtotalAfterDiscounts * SERVICE_FEE_PERCENT / 100)

  const total = nightSubtotalAfterDiscounts + serviceFee + cleaningFee
  const averageRate = Math.round(subtotal / nights)

  // Season summary for display
  const seasonSummary = []
  if (seasonNights.peak > 0) seasonSummary.push({ id: 'peak', nights: seasonNights.peak, rate: seasonRates.peak })
  if (seasonNights.high > 0) seasonSummary.push({ id: 'high', nights: seasonNights.high, rate: seasonRates.high })
  if (seasonNights.low  > 0) seasonSummary.push({ id: 'low',  nights: seasonNights.low,  rate: seasonRates.low })

  return {
    nights,
    subtotal,
    weeklyDiscount,
    promoDiscount,
    activePromo,
    cleaningFee,
    serviceFee,
    total,
    averageRate,
    seasonSummary,
    mixedSeasons: seasonSummary.length > 1,
  }
}

export { getSeasonId }
