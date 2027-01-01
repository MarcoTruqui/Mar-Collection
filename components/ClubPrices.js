import { CLUB_PRICES, CLUB_PRICES_EXTRA } from '@/lib/puntaMitaClub'

// Membership price table, shared by the villa pages and the Punta Mita guide.
export default function ClubPrices({ lang }) {
  const key = lang === 'es' ? 'es' : 'en'
  return (
    <div>
      <dl>
        {CLUB_PRICES[key].map(([who, price]) => (
          <div key={who} className="flex items-baseline justify-between gap-6 border-b border-navy/15 py-2.5">
            <dt className="text-navy/80 text-[15px]">{who}</dt>
            <dd className="font-serif text-xl text-navy whitespace-nowrap">{price}</dd>
          </div>
        ))}
      </dl>
      <p className="text-navy/60 text-[13px] mt-3">{CLUB_PRICES_EXTRA[key]}</p>
    </div>
  )
}
