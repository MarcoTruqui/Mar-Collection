import { getLowSeasonRate } from '@/lib/pricingEngine'

// The "From" price shown wherever no dates are chosen: always the low-season
// rate, whatever season today is (Marco, 2027-01-01). Real prices for chosen
// dates come from calculateStayPrice instead.
export function getFromRate(rates, slug, fallback) {
  // Today in the villas' own time zone, so every visitor sees the same rate.
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bahia_Banderas' })
  return getLowSeasonRate(rates?.[slug], new Date(today)) ?? fallback
}
