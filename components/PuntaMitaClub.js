import Link from '@/components/LocaleLink'
import ClubPrices from '@/components/ClubPrices'

// Optional club membership, shown on the Punta Mita villa pages only. It is NOT
// included in the stay: the Punta Mita development charges guests directly
// (prices in lib/puntaMitaClub.js).
// The full story lives at /punta-mita#club.
const COPY = {
  en: {
    eyebrow: 'Optional add-on',
    title: 'Add a Punta Mita club membership',
    intro: 'Staying here means you can add a club membership to your trip, which opens up Punta Mita’s private amenities:',
    items: [
      ['Beach clubs', 'Pacífico, Kupuri, Sufi, Sea Breeze and El Surf Club, each with its own setting and restaurant'],
      ['Golf', 'Two Jack Nicklaus courses, with twelve holes along the ocean'],
      ['Tennis and gym', 'Ten courts lit for night play and a fitness center'],
      ['Families', 'Kids’ club, teen clubhouse and family pools'],
      ['On the water', 'Surf at La Lancha, paddleboard, sailing and snorkeling'],
      ['Spas', 'Treatments at the Pacífico and Kupuri beach clubs'],
    ],
    feeTitle: 'Membership prices',
    fee: 'Not included in the villa price. The Punta Mita development charges it to you directly, separately from your booking with us. Tell us if you’d like it and we’ll explain how to set it up.',
    note: 'Golf, spa treatments, lessons, food and drinks are generally extra, even with the membership. Prices, club rules and capacity can change, so ask us before you travel.',
    link: 'Get to know Punta Mita',
  },
  es: {
    eyebrow: 'Opcional',
    title: 'Agrega la membresía de los clubes de Punta Mita',
    intro: 'Al hospedarte aquí puedes agregar una membresía a tu viaje, que te abre las puertas de las amenidades privadas de Punta Mita:',
    items: [
      ['Clubes de playa', 'Pacífico, Kupuri, Sufi, Sea Breeze y El Surf Club, cada uno con su propio ambiente y restaurante'],
      ['Golf', 'Dos campos de Jack Nicklaus, con doce hoyos junto al mar'],
      ['Tenis y gimnasio', 'Diez canchas iluminadas para jugar de noche y centro de fitness'],
      ['Familias', 'Club infantil, casa club para adolescentes y albercas familiares'],
      ['En el mar', 'Surf en La Lancha, paddleboard, vela y esnórquel'],
      ['Spas', 'Tratamientos en los clubes de playa Pacífico y Kupuri'],
    ],
    feeTitle: 'Precios de la membresía',
    fee: 'No está incluida en el precio de la villa. El desarrollo Punta Mita te la cobra directamente, aparte de tu reserva con nosotros. Dinos si te interesa y te explicamos cómo tramitarla.',
    note: 'El golf, los tratamientos de spa, las clases, los alimentos y las bebidas generalmente se pagan aparte, incluso con la membresía. Los precios, las reglas y el cupo de los clubes pueden cambiar; consúltanos antes de viajar.',
    link: 'Conoce Punta Mita',
  },
}

export default function PuntaMitaClub({ lang }) {
  const c = COPY[lang] ?? COPY.en
  return (
    <div className="bg-linen p-6 md:p-9 mt-14">
      <p className="eyebrow mb-3">{c.eyebrow}</p>
      <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">{c.title}</h2>
      <p className="text-navy/80 text-[15px] leading-relaxed mb-6">{c.intro}</p>
      <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-5">
        {c.items.map(([name, text]) => (
          <div key={name} className="border-t border-navy/15 pt-4">
            <dt className="font-serif text-xl text-navy mb-1">{name}</dt>
            <dd className="text-navy/70 text-[14px] leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-navy/15 mt-7 pt-5">
        <p className="font-serif text-2xl text-navy mb-2">{c.feeTitle}</p>
        <ClubPrices lang={lang} />
        <p className="text-navy/80 text-[15px] leading-relaxed mt-4">{c.fee}</p>
      </div>
      <p className="text-navy/60 text-[13px] leading-relaxed mt-4">{c.note}</p>
      <Link href="/punta-mita#club" className="btn-outline inline-block mt-6">{c.link}</Link>
    </div>
  )
}
