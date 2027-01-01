import Image from 'next/image'
import AreaPageLayout, { Section } from '@/components/AreaPageLayout'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/structuredData'
import { buildMetadata } from '@/lib/seo'
import Link from '@/components/LocaleLink'
import ClubPrices from '@/components/ClubPrices'
import { BRAND_NAME } from '@/lib/brand'

// Facts about the peninsula come from puntamita.com and clubpuntamita.com
// (read 2027-01-01), written in our own words. Opening hours, fees and prices
// are left out on purpose: they change, and the clubs don't publish them all.
const IMG = id => `https://res.cloudinary.com/dwutnv1bb/image/upload/${id}.jpg`

const copy = {
  en: {
    metaTitle: 'Punta Mita Villa Rentals & Guide — Golf, Beach Clubs, Surf',
    metaDescription: 'Punta Mita villa rentals with a golf cart and optional club membership, plus a guide to the peninsula: two Jack Nicklaus golf courses, five beach clubs, tennis, surf, the Marietas Islands and where to eat.',
    breadcrumbHome: 'Home',
    eyebrow: 'Riviera Nayarit',
    title: 'Punta Mita Villa Rentals',
    subtitle: 'A private peninsula at the northern tip of Bahía de Banderas, with golf, beach clubs and surf a short golf cart ride from your villa.',
    facts: [
      ['1,500', 'acres, behind gates'],
      ['9.5 mi', 'of Pacific coastline'],
      ['36', 'holes by Jack Nicklaus'],
      ['5', 'beach clubs'],
    ],
    introTitle: 'Get to Know Punta Mita',
    intro: [
      'Punta Mita is a spear-shaped peninsula where Bahía de Banderas meets the open Pacific. Water surrounds it on three sides, so one shore can have surf while another is calm enough to swim. The whole point is a single gated community of homes, two hotels, golf courses and beach clubs, linked by quiet roads and almost four miles of trails for walking, running and cycling.',
      `Most people get around by golf cart. Both ${BRAND_NAME} villas here, Palmas 8 and Las Terrazas G-32, sit beside the golf course and come with a cart, so breakfast by the water or an afternoon at a beach club doesn’t need a car.`,
    ],
    clubTitle: 'Adding a Club Membership',
    club: [
      'Punta Mita’s beach clubs, golf and sports facilities are private. They belong to the community and aren’t open to visitors from outside. When you stay at Palmas 8 or Las Terrazas G-32, you can add a club membership that gives you access during your trip.',
      'The membership is optional and isn’t part of the villa price. The Punta Mita development charges it to you directly, separately from your booking with us.',
      'It opens the door, but it doesn’t cover everything inside. Golf, spa treatments, lessons, food and drinks are generally extra, and some clubs limit numbers on busy days. Tell us what you’d like to do and we’ll confirm the current prices and rules and help you plan before you arrive.',
    ],
    clubsTitle: 'The Beach Clubs',
    clubsIntro: 'Each one has its own stretch of coast and its own mood, so it’s worth trying more than one.',
    clubs: [
      ['Pacífico Beach Club', 'The one to start with. There’s a quiet pool for adults beside the sand, and a family pool with a garden and playground. It also has a restaurant and a spa, with views of the golf course’s famous island green.'],
      ['Kupuri Beach Club', 'On Litibú Bay, and the best choice with children: it has a kids’ club, a shallow wading pool and a clubhouse for teenagers. Adults get a restaurant, a spa, water sports and Asai, a Japanese restaurant.'],
      ['Sufi Ocean Club', 'On the calmer bay side. It has a saltwater pool, steps into the bay from the pier, and a kitchen that mixes Mexican and Mediterranean cooking.'],
      ['Sea Breeze Beach Club', 'At The St. Regis, facing the Pacific, with a large infinity pool and a restaurant. Space for club members is limited and first come, first served.'],
      ['El Surf Club', 'On the sand at La Lancha, the most consistent surf break in the area. It’s the barefoot one, with fresh seafood and cold drinks between waves and views of the Marietas Islands. Surfboards, paddleboards and boogie boards are available to rent.'],
    ],
    golfTitle: 'Golf on the Pacific',
    golf: [
      'Jack Nicklaus designed both 18-hole, par-72 courses. Between them, twelve holes play along the ocean.',
      'Pacífico opened in 1999 and is known for an optional extra hole, the Tail of the Whale: a par 3 played to a green on a natural rock island in the sea. Bahía followed in 2009, with five ocean holes, bolder bunkering and up to 7,035 yards from the back tees.',
    ],
    golfAlt: 'Golf course view from the terrace of Las Terrazas G-32',
    seaTitle: 'Surf, Boats and Whales',
    sea: [
      'Surf schools, boats and dive guides work from the peninsula and from the village just outside the gates. You can learn to surf, paddleboard, sail, kayak, snorkel or go out fishing from the pier.',
      'The Marietas Islands are just offshore. They’re a bird sanctuary with more than 90 recorded species, with reef, dolphins and giant manta rays in the water around them. In winter, humpback whales come into the bay, and you can often see them from shore.',
    ],
    sportTitle: 'Tennis, Fitness and Spas',
    sport: [
      'The Tennis and Fitness Center has ten courts, five hard and five synthetic grass, all lit for evening play, as well as a gym and pro shop. There are spas at the Pacífico and Kupuri beach clubs, and at both hotels.',
    ],
    foodTitle: 'Where to Eat',
    food: [
      'Inside the gates you can have wood-fired pizza at Pacífico, sushi at Asai, steak at Carolina in The St. Regis, or Asian-inspired dishes over the ocean at Aramara in the Four Seasons. Book ahead in high season.',
      'For something more relaxed, go to the village of Punta de Mita, just outside the gates. It has a seafront walkway with seafood restaurants, small shops and fishing boats pulled up nearby.',
    ],
    whyTitle: 'Is Punta Mita Right for You?',
    why: [
      'Choose Punta Mita if you want privacy, security and a lot to do without leaving the gates. It suits golfers, surfers, families and groups of friends who’d rather share one house than book several hotel rooms.',
      'It’s the farthest of our three areas from the airport. If you’d rather walk to town for dinner, look at Bucerías or La Cruz de Huanacaxtle.',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      { question: 'How far is Punta Mita from Puerto Vallarta?', answer: 'Punta Mita is about 28 miles (45 km) from Puerto Vallarta International Airport (PVR), around 40-50 minutes by car, at the northern tip of Bahía de Banderas in the state of Nayarit.' },
      { question: 'Do villa guests get access to the Punta Mita beach clubs?', answer: `Yes, with an optional club membership. Guests at Palmas 8 and Las Terrazas G-32 can add one, charged directly by the Punta Mita development and not included in the villa price. It costs US$55 per person from age 12 and US$33 for children aged 6 to 11, for the whole stay, plus a 15% service fee and 16% tax. Children under 6 are free. Golf, spa treatments, lessons, food and drinks are generally extra.` },
      { question: 'Do Punta Mita villas include a golf cart?', answer: 'Yes. Palmas 8 and Las Terrazas G-32 both include a golf cart, which is how most people get around the peninsula.' },
      { question: 'Is Punta Mita good for golf and surfing?', answer: 'Yes. There are two Jack Nicklaus courses with twelve ocean holes between them, and surf breaks around the point for different levels, with calmer water on the bay side for swimming.' },
      { question: 'What is the difference between Punta Mita and Punta de Mita?', answer: 'Punta Mita is the private gated community on the peninsula. Punta de Mita is the public village just outside the gates, with restaurants, shops and surf schools.' },
    ],
    footerPre: 'Comparing areas? See our guide to',
    footerGuideLink: 'where to stay near Puerto Vallarta',
    footerOr: 'or browse',
    footerAnd: 'and',
    footerVillas: 'villas.',
    note: `${BRAND_NAME} is an independent villa rental company and is not affiliated with Club Punta Mita or the hotels mentioned here. Facilities and access rules are set by each club and can change.`,
  },
  es: {
    metaTitle: 'Renta de Villas en Punta Mita y Guía — Golf, Clubes de Playa, Surf',
    metaDescription: 'Renta de villas en Punta Mita con carrito de golf y membresía opcional de los clubes, y una guía de la península: dos campos de golf de Jack Nicklaus, cinco clubes de playa, tenis, surf, las Islas Marietas y dónde comer.',
    breadcrumbHome: 'Inicio',
    eyebrow: 'Riviera Nayarit',
    title: 'Renta de Villas en Punta Mita',
    subtitle: 'Una península privada en la punta norte de la Bahía de Banderas, con golf, clubes de playa y surf a unos minutos de tu villa en carrito de golf.',
    facts: [
      ['600 ha', 'en una comunidad privada'],
      ['15 km', 'de costa en el Pacífico'],
      ['36', 'hoyos de Jack Nicklaus'],
      ['5', 'clubes de playa'],
    ],
    introTitle: 'Conoce Punta Mita',
    intro: [
      'Punta Mita es una península en forma de punta de lanza, donde la Bahía de Banderas se abre al Pacífico. El mar la rodea por tres lados, así que en una orilla puede haber olas mientras en otra el agua está tranquila para nadar. Toda la punta es una sola comunidad privada con residencias, dos hoteles, campos de golf y clubes de playa, unidos por calles tranquilas y más de seis kilómetros de senderos para caminar, correr o andar en bici.',
      `Casi todos se mueven en carrito de golf. Las dos villas de ${BRAND_NAME} aquí, Palmas 8 y Las Terrazas G-32, están junto al campo de golf e incluyen carrito, así que no necesitas auto para desayunar frente al mar o pasar la tarde en un club de playa.`,
    ],
    clubTitle: 'Agrega la Membresía de los Clubes',
    club: [
      'Los clubes de playa, el golf y las instalaciones deportivas de Punta Mita son privados. Pertenecen a la comunidad y no están abiertos a visitantes de fuera. Al hospedarte en Palmas 8 o Las Terrazas G-32, puedes agregar una membresía que te da acceso durante tu viaje.',
      'La membresía es opcional y no forma parte del precio de la villa. El desarrollo Punta Mita te la cobra directamente, aparte de tu reserva con nosotros.',
      'Te abre la puerta, pero no cubre todo lo que hay adentro. El golf, los tratamientos de spa, las clases, los alimentos y las bebidas generalmente se pagan aparte, y algunos clubes limitan el cupo en días de mucha demanda. Dinos qué te gustaría hacer y te confirmamos los precios y las reglas vigentes y te ayudamos a planear todo antes de que llegues.',
    ],
    clubsTitle: 'Los Clubes de Playa',
    clubsIntro: 'Cada uno tiene su propio tramo de costa y su propio ambiente, así que vale la pena conocer más de uno.',
    clubs: [
      ['Pacífico Beach Club', 'El mejor para empezar. Tiene una alberca tranquila para adultos junto a la arena y otra familiar con jardín y juegos infantiles. También hay restaurante y spa, con vista al famoso green en la isla.'],
      ['Kupuri Beach Club', 'En la Bahía de Litibú, y la mejor opción si viajas con niños: tiene club infantil, chapoteadero y una casa club para adolescentes. Para los adultos hay restaurante, spa, deportes acuáticos y Asai, un restaurante japonés.'],
      ['Sufi Ocean Club', 'Del lado más tranquilo, el de la bahía. Tiene alberca de agua salada, acceso al mar desde el muelle y una cocina que mezcla lo mexicano con lo mediterráneo.'],
      ['Sea Breeze Beach Club', 'En el St. Regis, frente al Pacífico, con una gran alberca infinita y restaurante. El cupo para socios del club es limitado y se asigna por orden de llegada.'],
      ['El Surf Club', 'Sobre la arena de La Lancha, la rompiente más constante de la zona. Es el más relajado de todos, con mariscos frescos y bebidas frías entre ola y ola y vista a las Islas Marietas. Hay tablas de surf, paddleboard y boogie board en renta.'],
    ],
    golfTitle: 'Golf Frente al Pacífico',
    golf: [
      'Jack Nicklaus diseñó los dos campos, ambos de 18 hoyos y par 72. Entre los dos suman doce hoyos junto al mar.',
      'Pacífico abrió en 1999 y es famoso por un hoyo extra opcional, la Cola de la Ballena: un par 3 cuyo green está en una isla natural de roca dentro del mar. Bahía llegó en 2009, con cinco hoyos frente al mar, búnkers más atrevidos y hasta 7,035 yardas desde las salidas más largas.',
    ],
    golfAlt: 'Vista al campo de golf desde la terraza de Las Terrazas G-32',
    seaTitle: 'Surf, Lanchas y Ballenas',
    sea: [
      'Hay escuelas de surf, lanchas y guías de buceo tanto en la península como en el pueblo, justo afuera de la entrada. Puedes aprender a surfear, hacer paddleboard, velear, remar en kayak, esnorquelear o salir a pescar desde el muelle.',
      'Las Islas Marietas están justo enfrente. Son un santuario con más de 90 especies de aves registradas, y en el agua que las rodea hay arrecife, delfines y mantarrayas gigantes. En invierno las ballenas jorobadas entran a la bahía, y muchas veces se ven desde la orilla.',
    ],
    sportTitle: 'Tenis, Gimnasio y Spas',
    sport: [
      'El centro de tenis y fitness tiene diez canchas, cinco duras y cinco de pasto sintético, todas iluminadas para jugar de noche, además de gimnasio y tienda. Hay spas en los clubes de playa Pacífico y Kupuri, y en los dos hoteles.',
    ],
    foodTitle: 'Dónde Comer',
    food: [
      'Dentro de la comunidad puedes comer pizza a la leña en Pacífico, sushi en Asai, cortes en Carolina, en el St. Regis, o platillos de inspiración asiática frente al mar en Aramara, en el Four Seasons. En temporada alta conviene reservar.',
      'Para algo más relajado está el pueblo de Punta de Mita, justo afuera de la entrada. Tiene un andador frente al mar con restaurantes de mariscos, tienditas y lanchas de pescadores.',
    ],
    whyTitle: '¿Punta Mita Es para Ti?',
    why: [
      'Elige Punta Mita si buscas privacidad, seguridad y mucho que hacer sin salir de la comunidad. Es ideal para golfistas, surfistas, familias y grupos de amigos que prefieren compartir una casa en lugar de reservar varios cuartos de hotel.',
      'Es la más lejana al aeropuerto de nuestras tres zonas. Si prefieres ir caminando a cenar al pueblo, mira Bucerías o La Cruz de Huanacaxtle.',
    ],
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      { question: '¿Qué tan lejos está Punta Mita de Puerto Vallarta?', answer: 'Punta Mita está a unos 45 km del Aeropuerto Internacional de Puerto Vallarta (PVR), entre 40 y 50 minutos en auto, en la punta norte de la Bahía de Banderas, en el estado de Nayarit.' },
      { question: '¿Los huéspedes de las villas tienen acceso a los clubes de playa de Punta Mita?', answer: `Sí, con una membresía opcional. Los huéspedes de Palmas 8 y Las Terrazas G-32 pueden agregarla; la cobra directamente el desarrollo Punta Mita y no está incluida en el precio de la villa. Cuesta US$55 por persona desde los 12 años y US$33 para niños de 6 a 11 años, por toda la estancia, más 15% de cargo por servicio y 16% de IVA. Los menores de 6 años no pagan. El golf, los tratamientos de spa, las clases, los alimentos y las bebidas generalmente se pagan aparte.` },
      { question: '¿Las villas en Punta Mita incluyen carrito de golf?', answer: 'Sí. Palmas 8 y Las Terrazas G-32 incluyen carrito de golf, que es como casi todos se mueven por la península.' },
      { question: '¿Punta Mita es buena para golf y surf?', answer: 'Sí. Hay dos campos de Jack Nicklaus que suman doce hoyos junto al mar, y olas alrededor de la punta para distintos niveles, con agua más tranquila del lado de la bahía para nadar.' },
      { question: '¿Cuál es la diferencia entre Punta Mita y Punta de Mita?', answer: 'Punta Mita es la comunidad privada en la península. Punta de Mita es el pueblo que está justo afuera de la entrada, con restaurantes, tiendas y escuelas de surf.' },
    ],
    footerPre: '¿Comparando zonas? Consulta nuestra guía sobre',
    footerGuideLink: 'dónde hospedarte cerca de Puerto Vallarta',
    footerOr: 'o explora las villas de',
    footerAnd: 'y',
    footerVillas: '.',
    note: `${BRAND_NAME} es una empresa independiente de renta de villas y no está afiliada a Club Punta Mita ni a los hoteles mencionados. Cada club define sus instalaciones y reglas de acceso, que pueden cambiar.`,
  },
}

export function generateMetadata({ params }) {
  const c = copy[params.locale] ?? copy.en
  return buildMetadata({ path: '/punta-mita', locale: params.locale, title: c.metaTitle, description: c.metaDescription })
}

const Paragraphs = ({ items }) => items.map(text => <p key={text}>{text}</p>)

export default function PuntaMitaPage({ params }) {
  const c = copy[params.locale] ?? copy.en
  const jsonLd = [
    breadcrumbJsonLd([
      { name: c.breadcrumbHome, path: '/' },
      { name: 'Punta Mita', path: '/punta-mita' },
    ], params.locale),
    faqJsonLd(c.faqs),
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AreaPageLayout
        eyebrow={c.eyebrow}
        title={c.title}
        subtitle={c.subtitle}
        heroImage={IMG('palmas_01')}
        locationFilter="Punta Mita"
        locale={params.locale}
      >
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-8 border-y border-navy/15 py-8">
          {c.facts.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end px-2 text-center">
              <dt className="text-[13px] text-navy/60 mt-1">{label}</dt>
              <dd className="font-serif text-3xl md:text-4xl text-navy">{value}</dd>
            </div>
          ))}
        </dl>

        <Section title={c.introTitle}>
          <Paragraphs items={c.intro} />
        </Section>

        {/* The Punta Mita villa pages link here */}
        <div id="club" className="scroll-mt-28 bg-linen px-6 py-8 md:px-10 md:py-10">
          <Section title={c.clubTitle}>
            <Paragraphs items={c.club} />
            <ClubPrices lang={params.locale} />
          </Section>
        </div>

        <Section title={c.clubsTitle}>
          <p>{c.clubsIntro}</p>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8 pt-4">
            {c.clubs.map(([name, text]) => (
              <div key={name} className="border-t border-navy/15 pt-5">
                <h3 className="font-serif text-xl text-navy mb-2">{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={IMG('terrazas_12')} alt={c.golfAlt} fill className="object-cover" sizes="(max-width: 896px) 100vw, 896px" />
        </div>

        <Section title={c.golfTitle}>
          <Paragraphs items={c.golf} />
        </Section>

        <Section title={c.seaTitle}>
          <Paragraphs items={c.sea} />
        </Section>

        <Section title={c.sportTitle}>
          <Paragraphs items={c.sport} />
        </Section>

        <Section title={c.foodTitle}>
          <Paragraphs items={c.food} />
        </Section>

        <Section title={c.whyTitle}>
          <Paragraphs items={c.why} />
        </Section>

        <Section title={c.faqTitle}>
          <div className="space-y-6">
            {c.faqs.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="font-serif text-lg text-navy mb-1">{question}</h3>
                <p className="text-gray-600 leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <p className="text-sm text-gray-500">
            {c.footerPre}{' '}
            <Link href="/guides/where-to-stay-puerto-vallarta-area" className="text-gold underline hover:text-navy">
              {c.footerGuideLink}
            </Link>{' '}
            {c.footerOr}{' '}
            <Link href="/bucerias" className="text-gold underline hover:text-navy">Bucerías</Link> {c.footerAnd}{' '}
            <Link href="/la-cruz-de-huanacaxtle" className="text-gold underline hover:text-navy">La Cruz de Huanacaxtle</Link>
            {c.footerVillas === '.' ? '.' : ` ${c.footerVillas}`}
          </p>
          <p className="text-xs text-gray-500">{c.note}</p>
        </Section>
      </AreaPageLayout>
    </>
  )
}
