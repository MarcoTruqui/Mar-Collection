import { NextResponse } from 'next/server'
import properties from '@/data/properties'
import { guestLookup, villaNameToSlug } from '@/lib/appsScript'

export const dynamic = 'force-dynamic'

// Guest portal lookup: { code, lastName } → a safe summary of the guest's own
// direct reservation (villa, dates, status, total, paid, pending, payments).
// Any mismatch (wrong code, wrong last name, platform booking) returns the
// same generic "not found", slightly delayed, so the form can't be used to
// probe which codes exist.
const NOT_FOUND = { error: 'not_found' }
const pause = ms => new Promise(r => setTimeout(r, ms))

export async function POST(request) {
  let body
  try { body = await request.json() } catch { return NextResponse.json(NOT_FOUND, { status: 400 }) }

  const code = String(body.code || '').trim().toUpperCase().replace(/\s+/g, '')
  const lastName = String(body.lastName || '').trim()
  if (!/^[A-Z0-9-]{3,20}$/.test(code) || lastName.length < 2 || lastName.length > 60) {
    await pause(600)
    return NextResponse.json(NOT_FOUND, { status: 404 })
  }

  try {
    const r = await guestLookup({ code, lastName })
    if (!r || r.notFound || r.error) {
      await pause(600)
      return NextResponse.json(NOT_FOUND, { status: 404 })
    }
    // Reservaciones uses short names for a few units (e.g. "TH7")
    const ALIASES = { TH7: 'zantamar-th7', 'Zantamar TH7': 'zantamar-th7', ALIK: 'alik-a11', 'ALIK A11': 'alik-a11', 'Zantamar 205.': 'zantamar-205b' }
    const slug = villaNameToSlug(r.villa) || ALIASES[String(r.villa || '').trim()] || ''
    const property = properties.find(p => p.slug === slug)
    return NextResponse.json({
      code: r.code,
      guestFirstName: r.guestFirstName || '',
      propertyName: property?.name || r.villa,
      slug: slug || '',
      location: property?.location || '',
      image: property?.images?.[0] || '',
      checkin: r.checkin,
      checkout: r.checkout,
      guests: r.guests || null,
      status: r.status,               // confirmed | cancelled | other text
      currency: r.currency || 'MXN',
      total: Number(r.total) || 0,
      paid: Number(r.paid) || 0,
      pending: Math.max(0, Number(r.pending) || 0),
      payments: Array.isArray(r.payments) ? r.payments : [],
    })
  } catch (err) {
    console.error('guest-lookup error:', err.message)
    return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  }
}
