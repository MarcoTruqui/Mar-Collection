import { NextResponse } from 'next/server'
import { capturePayPalOrder, PaymentError } from '@/lib/payments'

export const dynamic = 'force-dynamic'

// Captures an approved PayPal order, checks PayPal charged exactly what's due,
// then records it in the Bookings sheet and emails guest + team.
export async function POST(request) {
  try {
    const { orderID, token } = await request.json()
    if (!orderID) return NextResponse.json({ error: 'Missing orderID' }, { status: 400 })
    const conf = await capturePayPalOrder(orderID, token)
    return NextResponse.json({ status: 'COMPLETED', ...conf })
  } catch (error) {
    if (error instanceof PaymentError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    console.error('paypal capture-order-from-token error:', error)
    return NextResponse.json({ error: 'Failed to capture PayPal order' }, { status: 500 })
  }
}
