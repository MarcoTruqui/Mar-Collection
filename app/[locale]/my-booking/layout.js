import { buildMetadata } from '@/lib/seo'

// Private guest page — kept out of search results.
export function generateMetadata({ params }) {
  const es = params.locale === 'es'
  return {
    ...buildMetadata({
      path: '/my-booking',
      locale: params.locale,
      title: es ? 'Mi reserva' : 'My booking',
      description: es
        ? 'Consulta tu reserva: fechas, villa, estado y pagos.'
        : 'View your reservation: dates, villa, status and payments.',
    }),
    robots: { index: false, follow: false },
  }
}

export default function MyBookingLayout({ children }) {
  return children
}
