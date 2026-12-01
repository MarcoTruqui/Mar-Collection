import { NextResponse } from 'next/server'
import { stripe, processStripeSession } from '@/lib/payments'

export const dynamic = 'force-dynamic'

// Stripe calls this the moment a card payment succeeds, so the payment is
// recorded and emailed even if the guest closes the tab before returning to
// the site. Setup (Stripe dashboard → Developers → Webhooks):
//   endpoint: https://www.truqui.com/api/stripe-webhook
//   event:    checkout.session.completed
//   then put the endpoint's signing secret in Vercel as STRIPE_WEBHOOK_SECRET.
export async function POST(request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!secret) return NextResponse.json({ error: 'Webhook not configured' }, { status: 400 })

  let event
  try {
    const body = await request.text()
    event = stripe.webhooks.constructEvent(body, request.headers.get('stripe-signature'), secret)
  } catch (err) {
    console.error('Stripe webhook signature check failed:', err.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    try {
      await processStripeSession(event.data.object.id)
    } catch (err) {
      console.error('Stripe webhook processing failed:', err.message)
      return NextResponse.json({ error: 'Processing failed' }, { status: 500 }) // Stripe retries
    }
  }
  return NextResponse.json({ received: true })
}
