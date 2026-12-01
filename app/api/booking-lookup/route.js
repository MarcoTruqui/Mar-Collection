import { NextResponse } from 'next/server'
import { loadBookingState, PaymentError } from '@/lib/payments'
import { paypalClientId } from '@/lib/paypal'

// Each request looks up a different live booking by token — never prerender or cache.
export const dynamic = 'force-dynamic'

// Display lookup for the /booking-payment page: the booking plus what's due
// now (deposit / full / balance). The routes that actually charge do their own
// independent lookup, so nothing here can be tampered with to change a charge.
export async function GET(request) {
  try {
    const token = new URL(request.url).searchParams.get('token')
    const { booking, plan, slug, propertyName, currency } = await loadBookingState(token)
    return NextResponse.json({
      propertyName,
      slug,
      currency,
      checkin: booking.checkin,
      checkout: booking.checkout,
      numGuests: booking.numGuests,
      plan,
      paypalClientId: paypalClientId(), // public by design — needed by the PayPal buttons
    })
  } catch (error) {
    if (error instanceof PaymentError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('booking-lookup error:', error)
    return NextResponse.json({ error: 'Booking not found.' }, { status: 404 })
  }
}
