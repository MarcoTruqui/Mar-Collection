import { getNightlyRate } from '@/lib/pricingEngine'

export function getCurrentRate(rates, slug, fallback) {
  // Today in the villas' own time zone, so every visitor sees the same rate.
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bahia_Banderas' })
  return getNightlyRate(rates?.[slug], new Date(today)) ?? fallback
}
