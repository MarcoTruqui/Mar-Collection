import { NextResponse } from 'next/server'
import { createStripeCheckout, PaymentError } from '@/lib/payments'

export const dynamic = 'force-dynamic'

// Runs only after a guest has signed the contract. The amount (50% deposit,
// 100% if arriving within 14 days, or the remaining balance) is decided
// server-side from the locked contract price — never from the browser.
export async function POST(request) {
  try {
    const { token } = await request.json()
    const url = await createStripeCheckout(token)
    return NextResponse.json({ url })
  } catch (error) {
    if (error instanceof PaymentError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('create-checkout-session-from-token error:', error)
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}
