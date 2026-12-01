import { NextResponse } from 'next/server'
import { processStripeSession, paypalConfirmation, PaymentError } from '@/lib/payments'

export const dynamic = 'force-dynamic'

// Used by /booking-confirmed. Every figure shown there is re-verified with
// Stripe or PayPal here, so a confirmation can't be faked by editing the URL.
//   ?session_id=cs_…          (Stripe — also records/emails if the webhook hasn't yet)
//   ?paypal=ORDERID&token=…   (PayPal — already recorded at capture time)
export async function GET(request) {
  const q = new URL(request.url).searchParams
  try {
    if (q.get('session_id')) {
      return NextResponse.json(await processStripeSession(q.get('session_id')))
    }
    if (q.get('paypal') && q.get('token')) {
      return NextResponse.json(await paypalConfirmation(q.get('paypal'), q.get('token')))
    }
    return NextResponse.json({ error: 'Missing payment reference.' }, { status: 400 })
  } catch (error) {
    if (error instanceof PaymentError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('payment-confirmation error:', error)
    return NextResponse.json({ error: 'Could not verify this payment.' }, { status: 500 })
  }
}
