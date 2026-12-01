const PAYPAL_API_BASE = process.env.PAYPAL_MODE === 'live'
  ? 'https://api-m.paypal.com'
  : 'https://api-m.sandbox.paypal.com'

// PayPal Client ID — public by design (the PayPal buttons need it in the
// browser), but stored in Vercel as a normal server setting (PAYPAL_CLIENT_ID)
// and handed to the payment page by /api/booking-lookup. The old
// NEXT_PUBLIC_PAYPAL_CLIENT_ID name still works as a fallback.
export function paypalClientId() {
  return process.env.PAYPAL_CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || ''
}

// Payments on/off switch (Vercel server setting PAYMENTS_ENABLED=true).
// Read at request time, so switching it needs no rebuild/redeploy.
export function paymentsEnabled() {
  return (process.env.PAYMENTS_ENABLED || process.env.NEXT_PUBLIC_PAYMENTS_ENABLED) === 'true'
}

export async function getPayPalAccessToken() {
  const clientId = paypalClientId()
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET

  const res = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
    },
    body: 'grant_type=client_credentials',
  })
  if (!res.ok) throw new Error(`PayPal auth failed: ${res.status}`)
  const data = await res.json()
  return data.access_token
}

export { PAYPAL_API_BASE }
