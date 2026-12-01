// Base address for guest-facing links the server builds (contract link after
// Book Now, Stripe's "return to site" pages). On a Vercel PREVIEW (private test
// copy) it's the preview's own address, so testing never bounces to the live
// site. Everywhere else it's NEXT_PUBLIC_SITE_URL (https://www.truqui.com).
// SEO tags (canonical, sitemap) deliberately keep using the live address.
export function appBaseUrl() {
  if (process.env.VERCEL_ENV === 'preview') {
    const host = process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL
    if (host) return `https://${host}`
  }
  return process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
}
