import { NextResponse } from 'next/server'
import { createPayPalOrder, PaymentError } from '@/lib/payments'

export const dynamic = 'force-dynamic'

// Runs only after a guest has signed the contract. Amount decided server-side
// (deposit / full / balance) from the locked contract price.
export async function POST(request) {
  try {
    const { token } = await request.json()
    const id = await createPayPalOrder(token)
    return NextResponse.json({ id })
  } catch (error) {
    if (error instanceof PaymentError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('paypal create-order-from-token error:', error)
    return NextResponse.json({ error: 'Failed to create PayPal order' }, { status: 500 })
  }
}
